<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Belajar Laravel · Apply Job Training</title>
    <link rel="stylesheet" href="{{ asset('css/learn.css') }}">
    <script defer src="{{ asset('js/lessons.js') }}"></script>
    <script defer src="{{ asset('js/learn.js') }}"></script>
</head>
<body>
<header>
    <div class="wrap bar">
        <strong><b aria-hidden="true">&lt;/&gt;</b> Belajar Laravel</strong>
        <nav><a href="{{ route('training.full') }}">Latihan lengkap</a>
        <a href="{{ route('products') }}">Katalog produk ↗</a></nav>
    </div>
</header>
<div class="wrap layout">
    <aside>
        <div class="bar"><strong>Materi</strong><span id="count"></span></div>
        <progress aria-label="Kuis selesai" id="progress"></progress>
        <select aria-label="Pilih materi" id="mobile"></select>
        <nav aria-label="Pilih materi" id="list"></nav>
        <small id="storage">Progres tersimpan di browser ini.</small>
    </aside>
    <main>
        <noscript>Aktifkan JavaScript untuk membuka latihan.</noscript>
        <small id="step"></small>
        <h1 tabindex="-1"></h1>
        <p id="intro"></p>
        <ol id="flow" aria-label="Alur"></ol>
        <section class="example">
            <div class="bar"><code id="file"></code><button id="copy">Salin kode</button></div>
            <pre><code id="code"></code></pre>
        </section>
        <h2>Bedah kode</h2>
        <dl></dl>
        <section class="practice"><strong>Coba sendiri</strong><p id="task"></p></section>
        <section class="quiz">
            <small>KUIS SINGKAT</small>
            <h2 id="question"></h2>
            <div id="options"></div>
            <p role="status" id="result"></p>
        </section>
        <details><summary>Latihan interview</summary><p id="interview"></p>
            <details><summary>Cek jawabanmu</summary><p id="answer"></p></details>
        </details>
        <footer class="bar"><button id="prev">← Kembali</button><button id="next">Lanjut →</button></footer>
    </main>
</div>
</body>
</html>
