<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Aplikasi latihan Full Stack Developer berbasis kebutuhan pasar kerja: Laravel, PHP, React, TypeScript, database, Rust, dan interview.">
    <title>Apply Job Training — Latihan Full Stack Developer</title>
    <link rel="stylesheet" href="{{ asset('css/training.css') }}">
</head>
<body>
<header class="topbar">
    <div class="brand">
        <div class="brand-mark" aria-hidden="true">&lt;/&gt;</div>
        <div>
            <strong>Apply Job Training</strong>
            <span>Latihan Full Stack Developer</span>
        </div>
    </div>
    <div class="progress-wrap" aria-label="Progress belajar">
        <div class="progress-meta">
            <span id="progressText">0% selesai</span>
            <button id="resetProgress" class="ghost-btn" type="button">Reset progress</button>
        </div>
        <div class="progress-track"><div id="progressBar" class="progress-bar"></div></div>
    </div>
</header>

<main class="page">
    <section class="hero">
        <a href="{{ route('products') }}" style="color:inherit;font-weight:700">Buka latihan katalog produk →</a>
        <p class="eyebrow">Untuk Bagus • Laravel PHP sebagai kekuatan utama • Rust sebagai diferensiasi</p>
        <h1>Mulai dulu. Kecil, konsisten, lalu makin jago.</h1>
        <p class="hero-copy">
            Pasar tidak lagi mencari orang yang hanya bisa Laravel. Perusahaan mencari developer yang bisa
            membangun sistem utuh: backend, frontend modern, REST API, database, Git, testing,
            deployment dasar, dan mampu menjelaskan serta men-debug kodenya sendiri.
        </p>
        <div class="principles" aria-label="Prinsip belajar">
            <span>01 Eliminate</span>
            <span>02 Simplify</span>
            <span>03 Compound</span>
            <span>80/20</span>
            <span>CRUD tanpa AI</span>
            <span>AI sebagai akselerator</span>
        </div>
        <div class="hero-stats">
            <div><strong id="statModules">10</strong><span>modul</span></div>
            <div><strong id="statQuiz">24</strong><span>soal kuis</span></div>
            <div><strong id="statFlashcards">24</strong><span>flashcard</span></div>
            <div><strong>15</strong><span>menit drill</span></div>
        </div>
    </section>

    <section class="toolbar" aria-label="Pencarian dan filter modul">
        <label class="search-box">
            <span>Cari materi</span>
            <input id="searchInput" type="search" placeholder="Contoh: N+1, CSRF, React, ownership..." autocomplete="off">
        </label>
        <div id="trackChips" class="chips" aria-label="Filter jalur belajar"></div>
    </section>

    <nav class="mode-tabs" aria-label="Mode latihan">
        <button class="mode-btn active" type="button" data-mode="modules">Materi</button>
        <button class="mode-btn" type="button" data-mode="quiz">Kuis</button>
        <button class="mode-btn" type="button" data-mode="flashcard">Flashcard</button>
        <button class="mode-btn" type="button" data-mode="drill">Drill Interview 15 Menit</button>
    </nav>

    <section id="view-modules" class="view modules-layout">
        <aside class="module-panel">
            <div class="panel-head">
                <h2>Modul</h2>
                <p>Prioritaskan Auth, REST API, dan Database karena itu celah drill terbesarmu.</p>
            </div>
            <div id="moduleList" class="module-list"></div>
        </aside>
        <article id="moduleDetail" class="module-detail" aria-live="polite"></article>
    </section>

    <section id="view-quiz" class="view hidden">
        <div id="quizBox" class="practice-card"></div>
    </section>

    <section id="view-flashcard" class="view hidden">
        <div id="flashcardBox" class="practice-card"></div>
    </section>

    <section id="view-drill" class="view hidden">
        <div id="drillBox" class="practice-card"></div>
    </section>
</main>

<footer class="footer">
    <p>Progress checklist, skor kuis, dan flashcard tersimpan lokal di browser. Tidak ada data yang dikirim ke server.</p>
    <p>People don't buy what you sell; they buy what it does for them. Tunjukkan manfaat sistem yang kamu bangun.</p>
</footer>

<script src="{{ asset('js/training.js') }}"></script>
</body>
</html>
