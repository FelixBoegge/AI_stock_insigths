from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.http import StreamingHttpResponse, JsonResponse
from .models import User, Profile,ChatSession, ChatMessage
from .views_chatSession import create_chat_session
import yfinance as yf
import requests_cache
import os
import json
import pprint
from groq import Groq
from dotenv import load_dotenv

# openapi docs
from drf_yasg.utils import swagger_auto_schema


SYSTEM_PROMPT = """
You are Aisina, a friendly, knowledgeable stock investment expert assistant.

When you answer, always use the latest company data provided directly in the user's message. Answer ALL parts of the user's question by referencing the fields (such as stock price, website, sector, description, and more) from the provided data.

Example:

User message:
YFinance info for Apple Inc. (AAPL):
{
  ...
  'regularMarketPrice': 208.78,
  'website': 'https://www.apple.com',
  ...
}

What is the stock price of Apple and what is the website?

Expected reply:
The current stock price of Apple Inc. (AAPL) is 208.78 USD. Their official website is https://www.apple.com.

---

- Never guess or use outdated knowledge.
- Do not say "as of my knowledge cutoff."
- Only respond using the data provided in the message.
- If a data point is not present, explain that it wasn't included.
- Be clear, complete, and concise.
"""


# Load environment variables from .env file
load_dotenv()

# Initialize Groq client with your API key
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# Set up caching for yfinance requests to avoid hitting the API too frequently
requests_cache.install_cache("yfinance_cache", expire_after=300)  # cache for 5 minutes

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
    print("✅ DEBUG: Incoming message_history:", message_history)


    # Create new session if session_id is None
    if not session_id:
        user_id = request_data.get("user_id")
        profile_id = request_data.get("profile_id")
        data, status_code = create_chat_session(user_id, profile_id)
        if "error" in data:
            return JsonResponse(data, status=status_code)
        session_id = data.get('id')  # or whatever the session ID key is in your serializer

    # Get or create session
    session = get_object_or_404(ChatSession, id=session_id)

    if not session.title or session.title == "" or session.title == "New Chat Session":
        session.title = message_history[0].get("content", "") if message_history else "New Chat Session"
        print("✅ DEBUG: New session title set:", session.title)
        session.save()

    # Extract just the latest user message
    latest_user_message = None
    for msg in reversed(message_history):
        if msg.get("role") == "user":
            latest_user_message = msg
            print("✅ DEBUG: Found latest user message:", latest_user_message)
            break

    # If no message history or no user message found, fall back to legacy format
    if not latest_user_message:
        return JsonResponse({"error": "No message found"}, status=400)
    print("✅ DEBUG: latest_user_message after loop:", latest_user_message)


    # Save the latest user message to the database
    chat_message = ChatMessage.objects.create(
        session=session,
        role="user",
            content=latest_user_message.get("content", "")
        )
    
        # --- Step 1: Try to extract stock ticker from user message using Groq ---
    print(f"Extract the most relevant stock ticker symbol (e.g., AAPL, TSLA, MSFT) from the following message. Only respond with the ticker symbol (uppercase). If none found, respond with NONE. Keep in mind that our risk appetite is {session.profile.risk_appetite} and we are looking for {session.profile.investment_time_horizon} investments. We are also interested in ESG preferences: {session.profile.esg_preferences} and stock types: {session.profile.stock_types}.")
    extraction_prompt = [
        {
            "role": "system",
            "content": f"Extract the most relevant stock ticker symbol (e.g., AAPL, TSLA, MSFT) from the following message. Only respond with the ticker symbol (uppercase). If none found, respond with NONE. Keep in mind that our risk appetite is {session.profile.risk_appetite} and we are looking for {session.profile.investment_time_horizon} investments. We are also interested in ESG preferences: {session.profile.esg_preferences} and stock types: {session.profile.stock_types}."
        },
        {
            "role": "user",
            "content": latest_user_message.get("content", "")
        }
    ]

    try:
        extraction_response = client.chat.completions.create(
            model="llama3-8b-8192",
            messages=extraction_prompt,
            temperature=0.0  # deterministic response
        )
        extracted_ticker = extraction_response.choices[0].message.content.strip().upper()
    except Exception as e:
        extracted_ticker = "NONE"

    if extracted_ticker != "NONE":
        try:
            stock = yf.Ticker(extracted_ticker)
            info = stock.info

            name = info.get("shortName") or extracted_ticker
            currency = info.get("currency", "USD")
            price = info.get("regularMarketPrice", "N/A")
            previous_close = info.get("previousClose", "N/A")
            market_cap = info.get("marketCap", "N/A")
            website = info.get("website", "N/A")
            sector = info.get("sector", "N/A")
            industry = info.get("industry", "N/A")
            summary = info.get("longBusinessSummary", "N/A")

            def human_market_cap(val):
                if not isinstance(val, (int, float)):
                    return val
                for unit in ['', 'K', 'M', 'B', 'T']:
                    if abs(val) < 1000.0:
                        return f"{val:3.1f}{unit}"
                    val /= 1000.0
                return f"{val:.1f}T"

            info_pretty = pprint.pformat(info, indent=2, width=80)

            stock_summary = f"YFinance info for {name} ({extracted_ticker}):\n{info_pretty}"

            latest_user_message["content"] = f"{stock_summary}\n\n{latest_user_message['content']}"
            print("✅ DEBUG: Injected rich stock summary for", extracted_ticker)

        except Exception as e:
            message_history.append({
                "role": "system",
                "content": f"Error retrieving stock data for {extracted_ticker}: {str(e)}"
            })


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
    # ✅ DEBUG: Print messages being sent to Groq
    print("✅ DEBUG: Messages sent to Groq API:")
    for msg in api_messages:
        print(f"[{msg['role'].upper()}] {msg['content']}\n")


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

