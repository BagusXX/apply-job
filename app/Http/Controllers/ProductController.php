<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProductRequest;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $products = Product::with('category')->latest('id')->simplePaginate(10);

        if ($request->routeIs('products.index')) {
            return response()->json($products);
        }

        return view('products', [
            'products' => $products,
            'categories' => Category::orderBy('name')->get(),
        ]);
    }

    public function show(Product $product)
    {
        return response()->json($product->load('category'));
    }

    public function store(ProductRequest $request)
    {
        $product = Product::create($request->validated());

        return response()->json($product->load('category'), 201);
    }

    public function update(ProductRequest $request, Product $product)
    {
        $product->update($request->validated());

        return response()->json($product->load('category'));
    }

    public function destroy(Request $request, Product $product)
    {
        abort_unless($request->user()->is_admin, 403);
        $product->delete();

        return response()->noContent();
    }
}
