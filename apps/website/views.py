from django.shortcuts import render
from django.http import HttpResponse
def index_view(requests):
    return render(requests, "website/index.html")


def video_view(requests):
    return render(requests, "videos/videos.html")


def podcast_view(requests):
    return render(requests, "podcasts/podcast.html")

def courses_view(requests):
    return render(requests, "courses/courses.html")

def books_view(requests):
    return render(requests, "books/books.html")

