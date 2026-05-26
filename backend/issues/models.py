from django.db import models
from users.models import User
from books.models import Book

class IssuedBook(models.Model):

    STATUS_CHOICES = (
        ('issued', 'Issued'),
        ('returned', 'Returned'),
    )

    student = models.ForeignKey(User, on_delete=models.CASCADE)
    book = models.ForeignKey(Book, on_delete=models.CASCADE)

    issue_date = models.DateTimeField(auto_now_add=True)

    due_date = models.DateField()

    return_date = models.DateField(null=True, blank=True)

    fine = models.DecimalField(max_digits=6, decimal_places=2, default=0)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='issued'
    )

    def __str__(self):
        return f"{self.student.username} - {self.book.title}"