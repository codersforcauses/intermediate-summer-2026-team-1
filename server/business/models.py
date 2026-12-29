from django.db import models


class Business(models.Model):
    businessId = models.AutoField(primary_key=True)
    businessName = models.CharField(max_length=150, null=False)

    def __str__(self):
        return self.businessName
