<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Katalog produk · Apply Job Training</title>
    <link rel="stylesheet" href="{{ asset('css/catalog.css') }}">
</head>
<body>
    <header>
        <a href="{{ route('training.index') }}">← Apply Job Training</a>
        @auth
            <form method="post" action="{{ route('logout') }}">
                @csrf
                {{ auth()->user()->is_admin ? 'Admin' : 'Anggota' }}
                <button class="light">Keluar</button>
            </form>
        @endauth
    </header>
    <main>@yield('content')</main>
</body>
</html>
