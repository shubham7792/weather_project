
from django.urls import path
from . import views

urlpatterns = [
    path('home/', views.home ),
    path("save_weather/", views.save_weather, name="save_weather")
]
