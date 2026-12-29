from django.test import TestCase
from .models import Business, Kitchen


class BusinessModelTests(TestCase):
    def test_create_business(self):
        biz = Business.objects.create(businessName="Burgers Inc.")
        self.assertEqual(str(biz), "Burgers Inc.")
        self.assertIsNotNone(biz.businessId)


class KitchenModelTests(TestCase):
    def test_create_kitchen_and_cascade_delete(self):
        biz = Business.objects.create(businessName="Burgers Inc.")
        kitchen = Kitchen.objects.create(
            kitchenName="Downtown Kitchen",
            kitchenType="Commercial",
            business=biz,
        )
        self.assertEqual(str(kitchen), "Downtown Kitchen")
        self.assertEqual(biz.kitchens.count(), 1)

        biz.delete()
        self.assertEqual(Kitchen.objects.count(), 0)
