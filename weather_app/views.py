from django.shortcuts import render
from django.template import loader


# Create your views here.


def home(request):
    return render (request, "weather.html")



from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import Weather
from django.utils import timezone

@csrf_exempt
def save_weather(request):
    if request.method == "POST":
        data = json.loads(request.body)
        weather = Weather.objects.create(
            city_name=data["city_name"],
            country=data["country"],
            temp=data["temp"],
            humidity=data["humidity"],
            date=timezone.now()
        )
        return JsonResponse({"status": "success", "id": weather.id})
    return JsonResponse({"status": "failed"}, status=400)
