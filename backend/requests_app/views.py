from datetime import date, timedelta

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import BookRequest
from .serializers import BookRequestSerializer

from books.models import Book
from issues.models import IssuedBook


# GET all requests
@api_view(['GET'])
def get_requests(request):
    requests = BookRequest.objects.all()
    serializer = BookRequestSerializer(requests, many=True)
    return Response(serializer.data)


# CREATE request
@api_view(['POST'])
def create_request(request):
    serializer = BookRequestSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# APPROVE request
@api_view(['POST'])
def approve_request(request, request_id):

    try:
        book_request = BookRequest.objects.get(id=request_id)

    except BookRequest.DoesNotExist:
        return Response(
            {"error": "Request not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if book_request.status != 'pending':
        return Response(
            {"error": "Request already processed"},
            status=status.HTTP_400_BAD_REQUEST
        )

    book = book_request.book

    if book.available_quantity <= 0:
        return Response(
            {"error": "Book not available"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # approve request
    book_request.status = 'approved'
    book_request.save()

    # reduce quantity
    book.available_quantity -= 1
    book.save()

    # create issue record
    IssuedBook.objects.create(
        student=book_request.student,
        book=book,
        due_date=date.today() + timedelta(days=7)
    )

    return Response({
        "message": "Book issued successfully"
    })

@api_view(['POST'])
def reject_request(request, request_id):

    try:
        book_request = BookRequest.objects.get(id=request_id)

    except BookRequest.DoesNotExist:
        return Response(
            {"error": "Request not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if book_request.status != 'pending':
        return Response(
            {"error": "Request already processed"},
            status=status.HTTP_400_BAD_REQUEST
        )

    book_request.status = 'rejected'
    book_request.save()

    return Response({
        "message": "Request rejected successfully"
    })

from books.models import Book
from .models import BookRequest
from issues.models import IssuedBook


@api_view(['GET'])
def dashboard(request):

    total_books = Book.objects.count()

    total_requests = BookRequest.objects.count()

    pending_requests = BookRequest.objects.filter(status='pending').count()

    issued_books = IssuedBook.objects.filter(status='issued').count()

    returned_books = IssuedBook.objects.filter(status='returned').count()

    return Response({
        "total_books": total_books,
        "total_requests": total_requests,
        "pending_requests": pending_requests,
        "issued_books": issued_books,
        "returned_books": returned_books
    })