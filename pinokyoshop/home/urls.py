from django.urls import path
from . import views

urlpatterns = [
    # Home
    path('', views.homeSector, name='home'),       # root URL
    path('home/', views.homeSector, name='home-page'),  # optional duplicate if needed

    # Shop
    path('myshop/', views.myshopSector, name='myshop'),

    # CRUD
    path('create/', views.createBook, name='create'),
    path('read/<int:pk>/', views.readOneBook, name='readOne'),
    path('update/<int:pk>/', views.updateBook, name='update'),
    path('delete/<int:pk>/', views.deleteBook, name='delete'),
]
