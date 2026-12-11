
from django.shortcuts import render


def podcasts(request):
    context = {
        "featured_episode": None,
        "episodes": [],
    }

    return render(request, "podcasts/podcast.html", context)


def podcast_detail(request, episode_id):
    context = {
        "episode": None,
    }

    return render(request, "podcasts/detail-podcast.html", context)
