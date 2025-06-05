from rest_framework import serializers
from django.contrib.auth.hashers import make_password

from .models import Profile, Stock, User, ProfileCompanyPreference, ChatMessage, ChatSession


class ChatbotQuerySerializer(serializers.Serializer):
    question = serializers.CharField(max_length=1000)
    context = serializers.CharField(max_length=1000, required=False)


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id', 'email', 'password', 'is_active', 'is_staff',
            'is_locked', 'login_attempts', 'last_login', 'created_at', 'updated_at'
        ]
        extra_kwargs = {
            'password': {'write_only': True},
            'is_locked': {'read_only': True},
            'login_attempts': {'read_only': True},
            "last_login": {'read_only': True},
            'created_at': {'read_only': True},
            'updated_at': {'read_only': True},
        }

    def create(self, validated_data):
        # Ensure the password is hashed before saving
        if 'password' in validated_data:
            validated_data['password'] = make_password(
                validated_data['password'])
        return super().create(validated_data)

    def update(self, instance, validated_data):
        # Hash password if it's being updated
        if 'password' in validated_data:
            validated_data['password'] = make_password(
                validated_data['password'])
        return super().update(instance, validated_data)


class LoginResponseSerializer(serializers.Serializer):
    user = UserSerializer()
    refresh = serializers.CharField()
    access = serializers.CharField()


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = '__all__'
        extra_kwargs = {
            'esg_preferences': {'required': False, 'allow_blank': True},
            'stock_types': {'required': False, 'allow_blank': True},
        }


class CompanyPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfileCompanyPreference
        fields = '__all__'


class ChatMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatMessage
        fields = ['id', 'session', 'role', 'content', 'timestamp']
        read_only_fields = ['id', 'timestamp']


class ChatSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatSession
        fields = ['id', 'profile', 'user', 'created_at', 'updated_at']
        read_only_fields = ['id', 'profile',
                            'user', 'created_at', 'updated_at']


class StockSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stock
        fields = ['id', 'user', 'name', 'short_version']
        read_only_fields = ['id', 'user', 'name', 'short_version']
        extra_kwargs = {
            'user': {'required': True, 'allow_null': False},
            'name': {'required': True, 'allow_blank': False},
            'short_version': {'required': True, 'allow_blank': False},
        }
