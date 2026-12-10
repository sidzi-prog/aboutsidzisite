from django.shortcuts import render
from django.http import HttpResponse
def index_view(requests):
    return render(requests, "website/index.html")


def video_view(requests):
    return render(requests, "website/videos.html")


def podcast_view(requests):
    return render(requests, "website/podcast.html")

def courses_view(requests):
    return render(requests, "website/courses.html")

def books_view(requests):
    return render(requests, "website/books.html")

