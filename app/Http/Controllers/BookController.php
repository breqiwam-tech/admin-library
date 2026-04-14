<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class BookController extends Controller
{
    /**
     * Display a listing of the saved books.
     */
    public function index(Request $request)
    {
        $books = $request->user()->books()->latest()->get();

        return Inertia::render('Dashboard', [
            'books' => $books
        ]);
    }

    /**
     * Search for books via Google Books API.
     */
    public function search(Request $request)
    {
        $query = $request->input('q');

        if (!$query) {
            return response()->json([]);
        }

        $apiKey = env('GOOGLE_BOOKS_API_KEY');
        
        $response = Http::get('https://www.googleapis.com/books/v1/volumes', [
            'q' => $query,
            'key' => $apiKey,
            'maxResults' => 20
        ]);

        if ($response->failed()) {
            return response()->json(['error' => 'Failed to fetch from Google Books API'], 500);
        }

        $items = $response->json('items', []);

        $books = collect($items)->map(function ($item) {
            $volumeInfo = $item['volumeInfo'] ?? [];
            return [
                'google_book_id' => $item['id'],
                'title' => $volumeInfo['title'] ?? 'Unknown Title',
                'authors' => $volumeInfo['authors'] ?? [],
                'thumbnail' => $volumeInfo['imageLinks']['thumbnail'] ?? null,
                'description' => $volumeInfo['description'] ?? null,
            ];
        });

        return response()->json($books);
    }

    /**
     * Store a newly saved book in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'google_book_id' => 'required|string',
            'title' => 'required|string',
            'authors' => 'nullable|array',
            'thumbnail' => 'nullable|string',
            'description' => 'nullable|string',
        ]);

        $book = $request->user()->books()->firstOrCreate(
            ['google_book_id' => $validated['google_book_id']],
            [
                'title' => $validated['title'],
                'authors' => $validated['authors'],
                'thumbnail' => $validated['thumbnail'],
                'description' => $validated['description'],
            ]
        );

        return back()->with('message', 'Book saved to library');
    }

    /**
     * Remove the specified book from storage.
     */
    public function destroy(Request $request, Book $book)
    {
        if ($book->user_id !== $request->user()->id) {
            abort(403);
        }

        $book->delete();

        return back()->with('message', 'Book removed from library');
    }
}
