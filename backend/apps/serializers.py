from rest_framework import serializers
from .models import Profile, ProfileCompanyPreference, ChatMessage

class ChatbotQuerySerializer(serializers.Serializer):
    question = serializers.CharField(max_length=1000)
    context = serializers.CharField(max_length=1000, required=False)


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = '__all__' 

class CompanyPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfileCompanyPreference
        fields = '__all__'  
        
class ChatMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatMessage
        fields = ['sender', 'content', 'timestamp']
