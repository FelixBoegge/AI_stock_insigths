from django.utils import timezone
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from django.contrib.auth.hashers import check_password
from rest_framework_simplejwt.tokens import RefreshToken, TokenError
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth import get_user_model

from drf_yasg import openapi
from drf_yasg.utils import swagger_auto_schema

from .models import User
from .serializers import UserSerializer


User = get_user_model()
MAX_LOGIN_ATTEMPTS = 5


class UserView(APIView):

    def post(self, request):
        email = request.data.get('email')

        # Check if email is already taken
        if (User.objects.filter(email=email).exists()):
            return Response({'error': f"Email: '{email}' is already taken"}, status=status.HTTP_409_CONFLICT)

        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        if not user:
            return Response({"error": "No user found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = UserSerializer(user)
        return Response(serializer.data)

    def delete(self, request):
        user = request.user
        if not user:
            return Response({"error": "No user found"}, status=status.HTTP_404_NOT_FOUND)

        user.delete()
        return Response({"message": f"User '{user.email}' got deleted"}, status=status.HTTP_200_OK)


class LoginView(APIView):
    """
    This endpoint takes an email and password. When the email exists and the password matches the user,
    the endpoint will return an access_token and a refresh_token. The access_token can be used in 
    subsequent requestes to secured enpooints to authorize the requester. It also gives the targeted
    endpoint the ability to identify the requester.
    The access_token expires after a certain time (can be viewe in settings.py), no matter if it was used or not.
    The issue a new access_token and refresh_token, an authorized request is made to Django native refresh endpoint,
    providing the current refresh_token. That endoint provides a new access_token and a new refresh_token.
    It is called automatically, as soon as the access_token is expired and used.

    """

    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        try:
            # Check if user exists
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({"error": f"User {email} does not exist."}, status=status.HTTP_401_UNAUTHORIZED)

        # Check if user is locked
        if user.is_locked:
            return Response({"error": "Account is locked due to too many failed login attempts."},
                            status=status.HTTP_403_FORBIDDEN)

        # Handle negative login attempt
        if not check_password(password, user.password):
            user.login_attempts += 1
            if user.login_attempts >= MAX_LOGIN_ATTEMPTS:
                user.is_locked = True
            user.save()
            return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

        # Successful login
        user.login_attempts = 0
        user.is_locked = False
        user.last_login = timezone.now()
        user.save()

        if not isinstance(user, User):
            return Response({"error": "Invalid user type"}, status=status.HTTP_400_BAD_REQUEST)

        # Generate JWT
        refresh = RefreshToken.for_user(user)
        user_data = UserSerializer(user).data

        return Response({
            "user": user_data,
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }, status=status.HTTP_200_OK)


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):

        # Fetches a valid refresh token
        refresh_token = request.data["refresh"]
        if not refresh_token:
            return Response({"error": "Refresh token is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            token = RefreshToken(refresh_token)
            # Blacklists the provided refresh token which effectivlely loggs out the user
            token.blacklist()
            return Response({"message": "Successfully logged out"}, status=status.HTTP_205_RESET_CONTENT)

        except TokenError as e:
            return Response({"error": f"Token error: {str(e)}"}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({"error": f"Unexpected error: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
