<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class BookController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Books/Index', [
            'books' => Auth::user()->books()->latest()->paginate(10),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Books/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'description' => 'nullable|string',
            'pages' => 'nullable|integer|min:1',
            'price' => 'nullable|numeric|min:0',
            'isbn' => 'nullable|string|max:20'
        ]);

        Auth::user()->books()->create($request->all());

        return redirect()->route('books.index')
            ->with('success', 'Buku berhasil ditambahkan!');
    }

    public function show(Book $book): Response
    {
        $this->authorize('view', $book);
        
        return Inertia::render('Books/Show', [
            'book' => $book
        ]);
    }

    public function edit(Book $book): Response
    {
        $this->authorize('update', $book);
        
        return Inertia::render('Books/Edit', [
            'book' => $book
        ]);
    }

    public function update(Request $request, Book $book)
    {
        $this->authorize('update', $book);

        $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'description' => 'nullable|string',
            'pages' => 'nullable|integer|min:1',
            'price' => 'nullable|numeric|min:0',
            'isbn' => 'nullable|string|max:20'
        ]);

        $book->update($request->all());

        return redirect()->route('books.index')
            ->with('success', 'Buku berhasil diupdate!');
    }

    public function destroy(Book $book)
    {
        $this->authorize('delete', $book);
        $book->delete();

        return redirect()->route('books.index')
            ->with('success', 'Buku berhasil dihapus!');
    }
}