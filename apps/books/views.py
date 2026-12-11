
from django.shortcuts import render


def books(request):
    context = {
        "books": [],
    }

    return render(request, "books/books.html", context)


def books_detail(request, book_id):
    context = {
        "book": None,
    }

    return render(request, "books/detail-book.html", context)
