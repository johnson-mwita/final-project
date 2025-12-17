from django.shortcuts import render, redirect
from django.contrib.admin.views.decorators import staff_member_required
from .models import Book
from .forms import BookForm


# HOME PAGE
def homeSector(request):
    # show featured/recent books on the homepage
    books = Book.objects.all().order_by('-created_at')
    return render(request, 'home/home.html', {'books': books})


# SHOP / LIST ALL BOOKS
def myshopSector(request):
    books = Book.objects.all()
    return render(request, 'home/myshop.html', {'books': books})


# CREATE BOOK
@staff_member_required
def createBook(request):
    if request.method == 'POST':
        form = BookForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('myshop')  # redirect after save
    else:
        form = BookForm()

    return render(request, 'home/first_form.html', {'form': form})


# READ ONE BOOK
def readOneBook(request, pk):
    book = Book.objects.get(id=pk)
    return render(request, 'home/read_one.html', {'book': book})


# UPDATE BOOK
@staff_member_required
def updateBook(request, pk):
    book = Book.objects.get(id=pk)

    if request.method == 'POST':
        form = BookForm(request.POST, instance=book)
        if form.is_valid():
            form.save()
            return redirect('myshop')
    else:
        form = BookForm(instance=book)

    return render(request, 'home/first_form.html', {'form': form})


# DELETE BOOK
@staff_member_required
def deleteBook(request, pk):
    book = Book.objects.get(id=pk)
    book.delete()
    return redirect('myshop')
