<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    protected $fillable = [
        'user_id',
        'google_book_id',
        'title',
        'authors',
        'thumbnail',
        'description',
    ];

    protected function casts(): array
    {
        return [
            'authors' => 'array',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
