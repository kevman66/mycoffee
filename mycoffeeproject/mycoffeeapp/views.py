from django.shortcuts import render

# Create your views here.

from rest_framework import viewsets
from .models import Harvest
from .serializers import HarvestSerializer

from django.http import HttpResponse

class HarvestViewSet(viewsets.ModelViewSet):
    queryset = Harvest.objects.all()
    serializer_class = HarvestSerializer

def home(request):
    return HttpResponse("Welcome to My Coffee App")