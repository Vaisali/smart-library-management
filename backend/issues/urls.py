from django.urls import path
from .views import return_book

urlpatterns = [
    path('return/<int:issue_id>/', return_book),
]