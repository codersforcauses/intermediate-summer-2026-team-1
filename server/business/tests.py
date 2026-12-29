from django.test import TestCase
from .models import Business


class BusinessModelTests(TestCase):
    def test_create_business(self):
        biz = Business.objects.create(businessName="Burgers Inc.")
        self.assertEqual(str(biz), "Burgers Inc.")
        self.assertIsNotNone(biz.businessId)
