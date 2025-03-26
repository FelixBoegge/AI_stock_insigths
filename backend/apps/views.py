from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from .models import Profile, ProfileCompanyPreference, ChatSession, ChatMessage
from .serializers import ProfileSerializer, CompanyPreferenceSerializer, ChatMessageSerializer

@api_view(['POST'])
def chatbot_query(request):
    """
    Accept a user query related to stock insights.
    For now, it will return a mock response.
    """
    query = request.data.get('question', '')
    context = request.data.get('context', '')

    # Mock response logic (replace this with real logic later)
    mock_response = {
        'answer': f"Here is a mock response to your query: '{query}' with context: '{context}'",
        'status': 'success'
    }

    return Response(mock_response)


# Get or Update User Profile
@api_view(['GET', 'PUT'])
def get_or_update_user_profile(request, profile_id):
    try:
        profile = Profile.objects.get(id=profile_id)
    except Profile.DoesNotExist:
        return Response({"error": "Profile not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = ProfileSerializer(profile)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = ProfileSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# List or Create Company Preferences
@api_view(['GET', 'POST'])
def list_or_create_company_preferences(request, profile_id):
    try:
        profile = Profile.objects.get(id=profile_id)
    except Profile.DoesNotExist:
        return Response({"error": "Profile not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        preferences = ProfileCompanyPreference.objects.filter(profile=profile)
        serializer = CompanyPreferenceSerializer(preferences, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        request.data['profile'] = profile_id  # Ensure the profile ID is included
        serializer = CompanyPreferenceSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Update or Delete a Company Preference
@api_view(['PUT', 'DELETE'])
def update_or_delete_company_preference(request, profile_id, preference_id):
    try:
        preference = ProfileCompanyPreference.objects.get(id=preference_id, profile_id=profile_id)
    except ProfileCompanyPreference.DoesNotExist:
        return Response({"error": "Preference not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = CompanyPreferenceSerializer(preference, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        preference.delete()
        return Response({"message": "Preference deleted"}, status=status.HTTP_204_NO_CONTENT)
    
    
# Start a New Chat Session
@api_view(['POST'])
def start_chat_session(request):
    try:
        user = request.user  # Assuming user is authenticated
        profile = user.profile  # Assuming user has a related profile
        
        session = ChatSession.objects.create(user=user, profile=profile)
        return JsonResponse({'session_id': str(session.id)}, status=status.HTTP_201_CREATED)

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    
    
# Retrieve Chat Session History
@api_view(['GET'])
def get_chat_history(request, session_id):
    session = get_object_or_404(ChatSession, id=session_id)

    # Retrieve all messages in the chat session
    messages = session.chat_messages.all().order_by('timestamp')
    
    # Serialize the messages
    messages_data = []
    for message in messages:
        messages_data.append({
            'sender': message.sender,
            'content': message.content,
            'timestamp': message.timestamp
        })

    return JsonResponse({'session_id': str(session.id), 'messages': messages_data})
