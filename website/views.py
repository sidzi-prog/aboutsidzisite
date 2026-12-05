from django.shortcuts import render
from django.http import HttpResponse
def index_view(requests):
    return HttpResponse("<h1>This is home page</h1>")


def about_view(requests):
    return HttpResponse("<h1>This is about page</h1>")


def contact_view(requests):
    return HttpResponse("<h1>This is contact page</h1>")

