const editor = document.querySelector('#editor');
const feedback = document.querySelector('#feedback');
const cancel = document.querySelector('#cancel');
const heading = document.querySelector('#heading');
let editing = null;
let busy = false;

async function request(url, method, body) {
    const response = await fetch(url, {
        method,
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
        },
        body: JSON.stringify(body),
    });
    if ([401, 419].includes(response.status)) throw new Error('Muat ulang halaman untuk masuk kembali.');
    if (response.status === 204) return;
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Permintaan gagal.');
    return data;
}

async function run(action) {
    if (busy) return;
    busy = true;
    feedback.textContent = '';
    document.querySelectorAll('main button').forEach(button => button.disabled = true);
    try {
        await action();
    } catch (error) {
        feedback.textContent = error.message;
        feedback.scrollIntoView({ block: 'nearest' });
    } finally {
        busy = false;
        document.querySelectorAll('main button').forEach(button => button.disabled = false);
    }
}

editor.addEventListener('reset', () => {
    editing = null;
    cancel.hidden = true;
    heading.textContent = 'Tambah produk';
    feedback.textContent = '';
});

editor.addEventListener('submit', event => {
    event.preventDefault();
    run(async () => {
        const payload = Object.fromEntries(new FormData(editor));
        await request(editing || editor.dataset.api, editing ? 'PUT' : 'POST', payload);
        if (editing) location.reload();
        else location.assign(location.pathname);
    });
});

document.querySelectorAll('article[data-url]').forEach(row => {
    const url = row.dataset.url;
    row.querySelector('[data-edit]').onclick = () => run(async () => {
        const product = await request(url, 'GET');
        editing = url;
        for (const field of ['name', 'price', 'category_id']) {
            editor.elements.namedItem(field).value = product[field];
        }
        heading.textContent = 'Ubah produk';
        cancel.hidden = false;
        editor.elements.namedItem('name').focus();
    });
    row.querySelector('[data-delete]')?.addEventListener('click', () => run(async () => {
        if (!confirm('Hapus produk ini?')) return;
        await request(url, 'DELETE');
        location.reload();
    }));
});
