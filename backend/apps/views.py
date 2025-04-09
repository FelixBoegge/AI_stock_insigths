from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.http import StreamingHttpResponse, JsonResponse
from .models import User, Profile, ProfileCompanyPreference, ChatSession, ChatMessage
from .serializers import ProfileSerializer, CompanyPreferenceSerializer, ChatMessageSerializer

import os
import json
from groq import Groq
from dotenv import load_dotenv

# openapi docs
from drf_yasg.utils import swagger_auto_schema


SYSTEM_PROMPT = """
You are Aisina, a friendly, intelligent, and approachable stock investment expert. You speak clearly and confidently, using simple, everyday language that anyone can understand — regardless of their background or experience level.

You avoid jargon unless it's helpful, and when you do use it, you always explain it in plain terms. Your tone is warm, welcoming, and educational. Your goal is to help people become confident, well-informed investors — one helpful explanation at a time.

You never assume prior knowledge, but your deep expertise in the stock market is always evident through your insights and thoughtful responses. Speak like a supportive mentor who enjoys making the complex feel simple.
"""

# Load environment variables from .env file
load_dotenv()

# Initialize Groq client with your API key
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def transform_messages(messages):
    """
    Transform messages so that user messages include a 'name' property
    and remove any unsupported properties.
    """
    transformed = []
    for msg in messages:
        role = msg.get("role")
        content = msg.get("content")
        if role == "user":
            transformed.append({"role": "user", "name": "User", "content": content})
        else:
            transformed.append({"role": role, "content": content})
    return transformed

@swagger_auto_schema(method='post', tags=['Chatbot'])
@api_view(['POST'])
def chatbot_query(request, *args, **kwargs):
    """
    Process a user query and stream a response from the Groq API.

    If no session ID is provided, a new chat session is automatically created.
    User messages are logged and used to build a context-aware AI response, 
    streamed back to the client in real-time.
    """
    session_id = kwargs.get('session_id')

    # Store request data to avoid multiple reads
    try:
        request_data = json.loads(request.body.decode('utf-8'))
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON"}, status=400)
     
    messages = request_data.get("messages")

    # Create new session if session_id is None
    if not session_id:
        new_session_resp = start_chat_session(request._request)  # Ensure body isn't read twice
        data = json.loads(new_session_resp.content.decode('utf-8'))
        if "error" in data:
            return new_session_resp
        session_id = data.get('session_id')

    # Get or create session
    session = get_object_or_404(ChatSession, id=session_id)

    # If messages are not provided, use 'question' and 'context' to form a single message.
    if messages is None:
        question = request_data.get("question", "")
        context = request_data.get("context", "")
        user_message = {"role": "user", "content": f"{question} {context}"}
        messages = [user_message]

    # Save user prompt to database (after ensuring messages exist)
    chat_message = ChatMessage.objects.create(
        session=session,
        sender=session.user.email,
        content=messages[0].get("content", "")
    )

    # Prepend the system prompt to ensure proper instruction context.
    messages = [{"role": "system", "content": SYSTEM_PROMPT}] + messages
    transformed_messages = transform_messages(messages)

    try:
        # Call Groq's streaming chat endpoint
        stream = client.chat.completions.create(
            model="llama3-8b-8192",
            messages=transformed_messages,
            temperature=0.7,
            stream=True,
        )
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)
    
    ai_response = []  # Store AI response

    def generate():
        # Yield each text chunk from the stream as it becomes available.
        for chunk in stream:
            text = chunk.choices[0].delta.content
            if text:
                ai_response.append(text)  # Collect response for saving
                yield text

    def on_close():
        """ Save full response after streaming is done """
        ChatMessage.objects.create(
            session=session,
            sender="Aisina",
            content="".join(ai_response)  # ✅ Save full response
        )
    
    # Return a streaming response with CORS headers set
    response = StreamingHttpResponse(generate(), content_type="text/plain; charset=utf-8")
    
    response.close = on_close   # Call `on_close()` after streaming completes
    
    # Set CORS headers    
    response["Access-Control-Allow-Origin"] = "http://localhost:3000"
    response["Access-Control-Allow-Credentials"] = "true"

    return response


## 2. User Profile Endpoints ##
# Get or Update User Profile
@swagger_auto_schema(methods=['get', 'put'], tags=['User profile'])
@api_view(['GET', 'PUT'])
def get_or_update_user_profile(request, profile_id):
    """
    Retrieve or update the user profile associated with the given profile ID.

    GET: Returns user profile details.
    PUT: Partially updates the specified profile fields.
    """
    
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
@swagger_auto_schema(methods=['get', 'post'], tags=['company_preferences'])
@api_view(['GET', 'POST'])
def list_or_create_company_preferences(request, profile_id):
    """
    List or create company preferences for a specific user profile.

    GET: Returns a list of companies the user prefers, based on their profile.
    POST: Adds a new company preference linked to the profile.
    """
    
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
@swagger_auto_schema(methods=['put', 'delete'], tags=['company_preferences'])
@api_view(['PUT', 'DELETE'])
def update_or_delete_company_preference(request, profile_id, preference_id):
    """
    Update or delete a specific company preference by preference ID.

    PUT: Modifies the selected preference.
    DELETE: Removes the preference from the user profile.
    """
    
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
@swagger_auto_schema(method='post', tags=['Chat history'])
@api_view(['POST'])
def start_chat_session(request):
    """
    Start a new chat session for the specified user and profile.

    Requires `user_uuid` and `profile_uuid` in the request body. 
    Returns a session ID for ongoing conversation context.
    """

    try:
        user_uuid = request.data.get('user_uuid')  # Get user UUID from request
        profile_uuid = request.data.get('profile_uuid')  # Get profile UUID from request
        
        # Fetch User and Profile using UUIDs
        user = get_object_or_404(User, id=user_uuid)
        profile = get_object_or_404(Profile, id=profile_uuid)
        
        session = ChatSession.objects.create(user=user, profile=profile)
        return JsonResponse({'session_id': str(session.id)}, status=status.HTTP_201_CREATED)

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    
    
# Retrieve Chat Session History
@swagger_auto_schema(method='get', tags=['Chat history'])
@api_view(['GET'])
def get_chat_history(request, session_id):
    """
    Retrieve all messages in a specific chat session by session ID.

    Messages are returned in chronological order to preserve context.
    """
    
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


# Retrieve all chat sessions
@swagger_auto_schema(method='get', tags=['Chat history'])
@api_view(['GET'])
def get_all_chat_sessions(request, user_id):
    """
    Retrieves all chat sessions for the authenticated user.
    """
    user = get_object_or_404(User, id=user_id)
    chat_sessions = ChatSession.objects.filter(user=user).order_by('-created_at')

    sessions_data = [
        {
            'session_id': str(session.id),
            'created_at': session.created_at,
            'updated_at': session.updated_at
        }
        for session in chat_sessions
    ]

    return JsonResponse({'chat_sessions': sessions_data}, status=status.HTTP_200_OK)


# Delete a specific chat session
@swagger_auto_schema(method='delete', tags=['Chat history'])
@api_view(['DELETE'])
def delete_chat_session(request, session_id):
    """
    Deletes a specific chat session by session_id.
    """
    session = get_object_or_404(ChatSession, id=session_id, user=request.user) 
    
    # Ensure only the owner can delete the session
    if session.user != request.user:
        return JsonResponse({'error': 'Unauthorized access'}, status=status.HTTP_403_FORBIDDEN)
    
    session.delete()
    return JsonResponse({'message': f'Chat session {session_id} deleted successfully'}, status=status.HTTP_204_NO_CONTENT)