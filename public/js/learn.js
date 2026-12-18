'use strict';

const $ = selector => document.querySelector(selector);
const key = 'apply-job.laravel.v1';
const done = new Set();
let current = 0;
let copyTimer;

function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
}

function storageWarning() {
    $('#storage').textContent = 'Progres hanya tersimpan selama halaman ini terbuka.';
    $('#storage').style.display = 'block';
}

try {
    const saved = JSON.parse(localStorage.getItem(key));
    lessons.forEach(({title}) => {
        if (saved?.done?.includes(title)) done.add(title);
    });
    if (lessons[saved?.current]) current = saved.current;
} catch {
    storageWarning();
}

function progress() {
    $('#count').textContent = done.size + ' / ' + lessons.length;
    $('#progress').max = lessons.length;
    $('#progress').value = done.size;
    $('#list').replaceChildren();
    $('#mobile').replaceChildren();
    lessons.forEach(({title}, index) => {
        const label = done.has(title) ? '✓' : String(index + 1).padStart(2, '0');
        const button = element('button', title);
        button.prepend(element('span', label));
        if (current === index) button.setAttribute('aria-current', 'step');
        button.onclick = () => show(index);
        $('#list').append(button);
        $('#mobile').add(new Option(label + '  ' + title, index));
    });
    $('#mobile').value = current;
    try {
        localStorage.setItem(key, JSON.stringify({done: [...done], current}));
    } catch {
        storageWarning();
    }
}

function show(index, focus = true) {
    current = index;
    const item = lessons[index];
    progress();
    $('#step').textContent = 'MATERI ' + (index + 1) + ' / ' + lessons.length;
    $('h1').textContent = item.title;
    for (const id of ['intro', 'file', 'code', 'task', 'question', 'interview', 'answer']) {
        $('#' + id).textContent = item[id];
    }
    $('#flow').replaceChildren(...item.flow.split(' → ').map(text => element('li', text)));
    $('dl').replaceChildren();
    for (const [part, meaning] of Object.entries(item.parts)) {
        $('dl').append(element('dt', part), element('dd', meaning));
    }
    document.querySelectorAll('details').forEach(detail => detail.open = false);
    $('#copy').textContent = 'Salin kode';
    $('#result').className = '';
    $('#result').textContent = done.has(item.title) ? '✓ Sudah dijawab benar. Kamu bisa coba lagi.' : '';
    $('#options').replaceChildren();
    const choices = [...item.other];
    choices.splice(Math.floor(Math.random() * 3), 0, item.correct);
    for (const choice of choices) {
        const button = element('button', choice);
        button.onclick = () => {
            const right = choice === item.correct;
            for (const option of $('#options').children) option.className = '';
            button.className = right ? 'right' : 'wrong';
            $('#result').className = button.className;
            $('#result').textContent = right ? 'Benar! ' + item.why : 'Belum tepat. Baca lagi bedah kode, lalu coba lagi.';
            if (right) {
                done.add(item.title);
                progress();
                if (done.size === lessons.length) $('#result').textContent += ' Semua kuis selesai!';
            }
        };
        $('#options').append(button);
    }
    $('#prev').disabled = index === 0;
    $('#next').textContent = index === lessons.length - 1 ? 'Kembali ke awal ↑' : 'Lanjut →';
    if (focus) {
        $('h1').focus({preventScroll:true});
        window.scrollTo(0, 0);
    }
}

$('#prev').onclick = () => show(current - 1);
$('#next').onclick = () => show((current + 1) % lessons.length);
$('#mobile').onchange = event => show(Number(event.target.value));
$('#copy').onclick = async () => {
    try {
        await navigator.clipboard.writeText($('#code').textContent);
        $('#copy').textContent = 'Tersalin ✓';
    } catch {
        window.getSelection().selectAllChildren($('#code'));
        $('#copy').textContent = 'Salin manual';
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => $('#copy').textContent = 'Salin kode', 1800);
};
show(current, false);
