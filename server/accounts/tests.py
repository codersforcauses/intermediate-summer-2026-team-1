from django.test import TestCase
from django.db import IntegrityError
from .models import User


class UserModelTests(TestCase):
    def test_create_user(self):  # tests if a user can be created
        user = User.objects.create(username="chef_sam", pin="pbkdf2_sha256$hashedpin")
        self.assertEqual(str(user), "chef_sam")
        self.assertIsNotNone(user.userId)

    def test_username_must_be_unique(self):  # makes sure that a username is unique
        User.objects.create(username="chef_sam", pin="hash1")
        with self.assertRaises(IntegrityError):
            User.objects.create(username="chef_sam", pin="hash2")
