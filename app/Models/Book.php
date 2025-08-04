<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'author',
        'description',
        'pages',
        'price',
        'isbn'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'pages' => 'integer'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}