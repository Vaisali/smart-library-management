from datetime import date

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import IssuedBook


@api_view(['POST'])
def return_book(request, issue_id):

    try:
        issued_book = IssuedBook.objects.get(id=issue_id)

    except IssuedBook.DoesNotExist:
        return Response(
            {"error": "Issued book not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if issued_book.status == 'returned':
        return Response(
            {"error": "Book already returned"},
            status=status.HTTP_400_BAD_REQUEST
        )

    today = date.today()

    issued_book.return_date = today
    issued_book.status = 'returned'

    # fine calculation
    if today > issued_book.due_date:

        late_days = (today - issued_book.due_date).days

        fine = late_days * 5

        issued_book.fine = fine

    issued_book.save()

    # increase available quantity
    book = issued_book.book
    book.available_quantity += 1
    book.save()

    return Response({
        "message": "Book returned successfully",
        "fine": issued_book.fine
    })