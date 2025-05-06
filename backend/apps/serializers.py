from rest_framework import serializers
from .models import Profile, ProfileCompanyPreference, ChatMessage, ChatSession


class ChatbotQuerySerializer(serializers.Serializer):
    question = serializers.CharField(max_length=1000)
    context = serializers.CharField(max_length=1000, required=False)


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
