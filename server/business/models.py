from django.db import models


class Business(models.Model):
    businessId = models.AutoField(primary_key=True)
    businessName = models.CharField(max_length=150, null=False)

    def __str__(self):
        return self.businessName


class Kitchen(models.Model):
    kitchenId = models.AutoField(primary_key=True)
    kitchenName = models.CharField(max_length=100, null=False)
    kitchenType = models.CharField(max_length=50)
    business = models.ForeignKey(Business, on_delete=models.CASCADE, related_name="kitchens", null=False)

    def __str__(self):
        return self.kitchenName
