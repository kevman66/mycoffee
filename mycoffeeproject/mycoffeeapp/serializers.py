from rest_framework import serializers
from .models import Harvest

class HarvestSerializer(serializers.ModelSerializer):
    class Meta:
        model = Harvest
        fields = "__all__"