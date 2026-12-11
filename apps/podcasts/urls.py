
from django.urls import path

from . import views

app_name = "podcasts"

urlpatterns = [
    path("", views.podcasts, name="podcasts"),
    path("<int:episode_id>/", views.podcast_detail, name="podcast_detail"),
]
