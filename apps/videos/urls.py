
from django.urls import path

from . import views

app_name = "videos"

urlpatterns = [
    path("", views.videos, name="videos"),
    path("<int:video_id>/", views.video_detail, name="video_detail"),
]
