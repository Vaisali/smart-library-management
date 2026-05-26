from django.urls import path
from .views import get_books, add_book

urlpatterns = [
    path('', get_books),
    path('add/', add_book),
]