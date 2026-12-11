from django.urls import path
from apps.website.views import *

urlpatterns = [
    path("", index_view, name="home"),
    path("podcast", podcast_view , name="podcasts"),
    path("videos", video_view, name= "videos"),
    path("courses", courses_view, name= "courses"),
    path("books", books_view, name="books")
]