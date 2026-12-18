@extends('catalog')

@section('content')
    <small>LATIHAN LARAVEL / 01</small>
    <h1>Katalog produk</h1>
    <p>Semua anggota bisa menambah dan mengubah produk. Hanya admin yang bisa menghapus.</p>
    <div class="grid">
        <form class="panel" id="editor" data-api="{{ route('products.index') }}">
            <h2 id="heading">Tambah produk</h2>
            <label>Nama produk <input name="name" maxlength="100" placeholder="Misalnya, Beras" required></label>
            <label>Kategori
                <select name="category_id" required>
                    @foreach ($categories as $category)
                        <option value="{{ $category->id }}">{{ $category->name }}</option>
                    @endforeach
                </select>
            </label>
            <label>Harga (Rp) <input type="number" min="0" max="1000000000" name="price" required></label>
            <button>Simpan</button>
            <button id="cancel" type="reset" class="light" hidden>Batal</button>
            <p id="feedback" role="alert"></p>
        </form>
        <section class="panel">
            <header><h2>Daftar produk</h2><a href="{{ route('products.index', ['page' => $products->currentPage()]) }}">Lihat JSON ↗</a></header>
            @forelse ($products as $product)
                <article data-url="{{ route('products.show', $product) }}">
                    <div><strong>{{ $product->name }}</strong><br>{{ $product->category->name }} · Rp{{ number_format($product->price, 0, ',', '.') }}</div>
                    <button class="light" data-edit>Ubah</button>
                    @if (auth()->user()->is_admin)
                        <button class="danger" data-delete>Hapus</button>
                    @endif
                </article>
            @empty
                <p>Belum ada produk di halaman ini.</p>
            @endforelse
            <nav>
                @if ($products->previousPageUrl())
                    <a href="{{ $products->previousPageUrl() }}">← Sebelumnya</a>
                @endif
                @if ($products->hasMorePages())
                    <a href="{{ $products->nextPageUrl() }}">Berikutnya →</a>
                @endif
            </nav>
        </section>
    </div>
    <script src="{{ asset('js/catalog.js') }}"></script>
@endsection
