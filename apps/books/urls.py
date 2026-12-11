from django.urls import path
from . import views

app_name = 'books'

urlpatterns = [
    path('', views.books, name='books'),
    path('<int:book_id>/', views.books_detail, name='books_detail'),
]