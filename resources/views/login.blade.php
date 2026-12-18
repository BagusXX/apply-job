@extends('catalog')

@section('content')
    <form class="panel login" method="post" action="{{ route('login') }}">
        @csrf
        <small>KATALOG PRODUK</small>
        <h1>Masuk</h1>
        @if ($errors->any())
            <p role="alert">{{ $errors->first() }}</p>
        @endif
        <label>Email <input name="email" type="email" autocomplete="username" value="{{ old('email') }}" required></label>
        <label>Kata sandi <input name="password" type="password" autocomplete="current-password" required></label>
        <button>Masuk ke katalog</button>
    </form>
@endsection
