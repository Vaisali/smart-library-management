from django.urls import path
from .views import (
    get_requests,
    create_request,
    approve_request,
    reject_request,
    dashboard,
)

urlpatterns = [
    path('', get_requests),
    path('create/', create_request),

    path('approve/<int:request_id>/', approve_request),
    path('reject/<int:request_id>/', reject_request),

    path('dashboard/', dashboard),
]