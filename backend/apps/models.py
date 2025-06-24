import uuid
from django.utils import timezone
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager

from django.db import models


class StockQuery(models.Model):
    user_query = models.TextField()
    response = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)


class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("Email must be set")
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save()
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        return self.create_user(email, password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email = models.EmailField(max_length=255, unique=True)
    is_staff = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    is_locked = models.BooleanField(default=False)
    is_superuser = models.BooleanField(default=False)
    login_attempts = models.IntegerField(default=0)
    last_login = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    objects = CustomUserManager()

    def __str__(self):
        return self.email


class Profile(models.Model):
    RISK_APPETITE_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ]

    TIME_HORIZON_CHOICES = [
        ('short', 'Short-term'),
        ('medium', 'Medium-term'),
        ('long', 'Long-term'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="profiles")
    profile_name = models.CharField(max_length=64)
    location = models.CharField(max_length=64)
    risk_appetite = models.CharField(
        max_length=16, choices=RISK_APPETITE_CHOICES)
    investment_time_horizon = models.CharField(
        max_length=16, choices=TIME_HORIZON_CHOICES)
    esg_preferences = models.CharField(max_length=64, blank=True)
    stock_types = models.CharField(max_length=64, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.user.email} - {self.profile_name}'


class Company(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    company_name = models.CharField(max_length=30, blank=True)
    company_ticker = models.CharField(max_length=30, blank=True)
    company_name = models.CharField(max_length=30, blank=True)
    company_sector = models.CharField(max_length=30, blank=True)
    marktet_cap = models.CharField(max_length=30, blank=True)

    def __str__(self):
        return f'{self.company_name} Company'


class ProfileCompanyPreference(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    profile = models.ForeignKey(
        Profile, on_delete=models.CASCADE, related_name="company_preferences")
    company = models.ForeignKey(
        Company, on_delete=models.CASCADE, related_name="profile_preferences")

    def __str__(self):
        return f"{self.profile.profile_name} prefers {self.company.company_name}"


class ChatSession(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="user_chat_sessions")
    profile = models.ForeignKey(
        Profile, on_delete=models.CASCADE, related_name="profile_chat_sessions")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    title = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return f"{self.profile.user.email} - {self.profile.profile_name} chat session"


class ChatMessage(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    session = models.ForeignKey(
        ChatSession, on_delete=models.CASCADE, related_name="chat_messages")
    role = models.CharField(max_length=50, blank=True)
    content = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.timestamp} {self.role}: {self.content}"


class Stock(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="stocks")
    name = models.CharField(max_length=100)
    short_version = models.CharField(max_length=10)

    def __str__(self):
        return f"{self.name} ({self.short_version})"
