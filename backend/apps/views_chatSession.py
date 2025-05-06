from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status

from drf_yasg import openapi
from drf_yasg.utils import swagger_auto_schema

from .models import Profile, User, ChatSession
from .serializers import ChatSessionSerializer, ChatMessageSerializer


class ChatSessionView(APIView):

    # Get all Chat Sessions for a specific Profile
    @swagger_auto_schema(
        operation_summary="Get all chat sessions for a user",
        operation_description="""
    Retrieve all chat sessions belonging to a specific user.

    ### 🔎 Query Parameters
    - `user_id` (UUID): The ID of the user you want to get chat sessions for.
    """,
        manual_parameters=[
            openapi.Parameter(
                'user_id', openapi.IN_QUERY,
                description="ID of the user to filter chat sessions by",
                type=openapi.TYPE_STRING,
                required=True
            )
        ],
        tags=["ChatSession"],
        responses={
            200: ChatSessionSerializer(many=True),
            404: "User not found"
        }
    )
    def get(self, request, user_id):
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": f"User with ID:{user_id} not found"}, status=status.HTTP_404_NOT_FOUND)

        chatSessions = ChatSession.objects.filter(
            user=user_id).order_by('-created_at')
        serializer = ChatSessionSerializer(chatSessions, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # Create a new ChatSession
    @swagger_auto_schema(
        operation_summary="Create a new chat session",
        operation_description="""
          Create a new chat session for a user and profile.

          ### 📝 Request Body
          ```json
          {
            "user_id": "uuid-of-user"
            "profile_id": "uuid-of-profile"
          }
          ```

          - `created_at` and `updated_at` will be automatically set.
          """,
        request_body=openapi.Schema(
            type=openapi.TYPE_OBJECT,
            required=["user_id", "profile_id"],
            properties={
                "user_id": openapi.Schema(type=openapi.TYPE_STRING, format="uuid"),
                "profile_id": openapi.Schema(type=openapi.TYPE_STRING, format="uuid")
            }
        ),
        tags=["ChatSession"],
        responses={
            201: ChatSessionSerializer,
            400: "Bad Request – Invalid input or validation error",
            404: "Profile not found",
            404: "User not found"
        }
    )
    def post(self, request):
        profile_id = request.data.get("profile_id")
        user_id = request.data.get("user_id")
        if not profile_id:
            return Response({"error": "profile_id is required"}, status=status.HTTP_400_BAD_REQUEST)
        if not user_id:
            return Response({"error": "user_id is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            profile = Profile.objects.get(id=profile_id)
            user = User.objects.get(id=user_id)
        except Profile.DoesNotExist:
            return Response({"error": f"Profile with ID:{profile_id} not found"}, status=status.HTTP_404_NOT_FOUND)
        except User.DoesNotExist:
            return Response({"error": f"User with ID:{user_id} not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = ChatSessionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(profile=profile, user=user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ChatSessionDetailView(APIView):

    # Delete a Chat Session by chatSession_id
    @swagger_auto_schema(
        operation_summary="Delete a chat session",
        operation_description="""
          Delete a chat session by its ID.
          """,
        tags=["ChatSession"],
        responses={
            204: "Chat session successfully deleted",
            404: "Not Found – Chat session with the given ID does not exist"
        }
    )
    def delete(self, request, session_id):
        try:
            chatSession = ChatSession.objects.get(id=session_id)
        except ChatSession.DoesNotExist:
            return Response({f"error": f"Chat Session with ID:{session_id} not found"}, status=status.HTTP_404_NOT_FOUND)

        # Make sure this ChatSession is associated to the Profile.
        # if str(chatSession.profile.id) != str(request.data.get("profile_id")):
        #    return Response({"error": f"Chat Session with ID:{session_id} is not associated to that profile."}, status=status.HTTP_403_FORBIDDEN)

        chatSession.delete()
        return Response({"message": f"ChatSession with ID:{session_id} deleted."}, status=status.HTTP_204_NO_CONTENT)


class ChatMessageView(APIView):

    # Get all Messages from one Chat Session by session_id
    @swagger_auto_schema(
        operation_summary="Get all messages from a chat session",
        operation_description="""
    Retrieve all chat messages associated with a specific chat session.

    ### 🔎 Query Parameters
    - `session_id` (UUID): The ID of the chat session you want messages from.
    """,
        manual_parameters=[
            openapi.Parameter(
                'session_id', openapi.IN_QUERY,
                description="ID of the chat session to retrieve messages for",
                type=openapi.TYPE_STRING,
                required=True
            )
        ],
        tags=["ChatSession"],
        responses={
            200: ChatMessageSerializer(many=True),
            404: "Chat session not found"
        }
    )
    def get(self, request, session_id):
        try:
            chatSession = ChatSession.objects.get(id=session_id)
        except ChatSession.DoesNotExist:
            return Response({"error": f"Chat Session with ID:{session_id} not found"}, status=status.HTTP_404_NOT_FOUND)

        # Retrieve all messages in the chat session
        messages = chatSession.chat_messages.all().order_by('timestamp')
        serializer = ChatMessageSerializer(messages, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
