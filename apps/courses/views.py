
from django.shortcuts import render


def courses(request):
    context = {
        "courses": [],
    }

    return render(request, "courses/courses.html", context)


def course_detail(request, course_id):
    context = {
        "course": None,
    }

    return render(request, "courses/detail-course.html", context)
