from rest_framework import serializers

class ChatbotQuerySerializer(serializers.Serializer):
    question = serializers.CharField(max_length=1000)
    context = serializers.CharField(max_length=1000, required=False)
