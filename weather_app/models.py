from django.db import models

# Create your models here.

class Weather(models.Model):
    city_name = models.CharField(max_length=50)
    country = models.CharField(max_length=50)
    temp = models.FloatField()
    humidity = models.FloatField()
    date = models.DateTimeField(auto_now_add=True)


    def __str__(self):
     return f"{self.city_name},{self.country} - {self.temp}°C"

