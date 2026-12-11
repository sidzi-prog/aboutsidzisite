
from django.shortcuts import render


def videos(request):
    context = {
        "featured_video": None,
        "videos": [],
    }

    return render(request, "videos/videos.html", context)


def video_detail(request, video_id):
    context = {
        "video": None,
    }

    return render(request, "videos/detail-video.html", context)
