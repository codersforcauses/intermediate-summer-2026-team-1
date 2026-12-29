from django.db import models


class User(models.Model):
    userId = models.AutoField(primary_key=True)
    username = models.CharField(max_length=50, unique=True, null=False)
    pin = models.CharField(max_length=128, null=False)  # store this as a hash, really the pin will be 6-8 digits

    def __str__(self):
        return self.username
