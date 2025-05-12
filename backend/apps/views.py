from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.http import StreamingHttpResponse, JsonResponse
from .models import User, Profile,ChatSession, ChatMessage
from .views_chatSession import create_chat_session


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
            transformed.append(
                {"role": "user", "name": "User", "content": content})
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

    messages = request_data.get("content")


    # Get the entire message history sent from frontend
    message_history = request_data.get("messages", [])

    # Create new session if session_id is None
    # TODO: generate session title from first message of new session and save it to the database
    if not session_id:
        user_id = request_data.get("user_id")
        profile_id = request_data.get("profile_id")
        data, status_code = create_chat_session(user_id, profile_id)
        if "error" in data:
            return JsonResponse(data, status=status_code)
        session_id = data.get('id')  # or whatever the session ID key is in your serializer

    # Get or create session
    session = get_object_or_404(ChatSession, id=session_id)

    # Extract just the latest user message
    latest_user_message = None
    for msg in reversed(message_history):
        if msg.get("role") == "user":
            latest_user_message = msg
            break

    # If no message history or no user message found, fall back to legacy format
    if not latest_user_message:
        content = request_data.get("content")
        question = request_data.get("question", "")
        context = request_data.get("context", "")

        if content:
            latest_user_message = {"role": "user", "content": content}
        else:
            latest_user_message = {"role": "user",
                                   "content": f"{question} {context}"}

        # Use just this message if no history
        message_history = [latest_user_message]

    # Save the latest user message to the database
    chat_message = ChatMessage.objects.create(
        session=session,
        role="user",
        content=latest_user_message.get("content", "")
    )

    # Prepare messages for the API - use system prompt + full message history
    api_messages = [{"role": "system", "content": SYSTEM_PROMPT}]

    # Filter out any parts field from messages (if present) and simplify to role/content
    cleaned_messages = []
    for msg in message_history:
        cleaned_messages.append({
            "role": msg.get("role"),
            "content": msg.get("content", "")
        })

    api_messages.extend(cleaned_messages)

    try:
        # Call Groq's streaming chat endpoint with the complete conversation history
        stream = client.chat.completions.create(
            model="llama3-8b-8192",
            messages=api_messages,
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
            role="assistant",
            content="".join(ai_response)  # ✅ Save full response
        )

    # Return a streaming response with CORS headers set
    response = StreamingHttpResponse(
        generate(), content_type="text/plain; charset=utf-8")

    response.close = on_close   # Call `on_close()` after streaming completes

    return response

