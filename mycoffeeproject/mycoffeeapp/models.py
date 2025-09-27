from django.db import models

# Create your models here.

class Harvest(models.Model):
    farmer_name = models.CharField(max_length=100)
    trees = models.IntegerField()
    weight_kg = models.FloatField()
    moisture = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.farmer_name} - {self.weight_kg}kg"