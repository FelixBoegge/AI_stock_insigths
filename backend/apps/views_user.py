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
from .serializers import UserSerializer, LoginResponseSerializer


User = get_user_model()
MAX_LOGIN_ATTEMPTS = 5

# Create a user------------------------------------------------------------------------------------------------------------------


class UserView(APIView):

    @swagger_auto_schema(
        operation_summary="Create a new user",
        operation_description="""
        This endpoint will create a new user.
        Please provide a User object in the request body.
        The provided password will be hashed and stored securely in the database.
        """,
        request_body=openapi.Schema(
            type=openapi.TYPE_OBJECT,
            required=["email", "password"],
            properties={
                'email': openapi.Schema(type=openapi.TYPE_STRING, format='email'),
                'password': openapi.Schema(type=openapi.TYPE_STRING, format='password'),
            },
        ),
        tags=['User'],
        responses={
            201: openapi.Response("User created successfully.", UserSerializer),
            400: "Invalid input.",
            409: "Email already taken."
        },
    )
    # Create a user
    def post(self, request):
        email = request.data.get('email')

        # Check if email is already taken
        if (User.objects.filter(email=email).exists()):
            return Response({'error': f"Email: '{email}' is already taken."}, status=status.HTTP_409_CONFLICT)

        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# Get a user---------------------------------------------------------------------------------------------------------------------


class UserDetailView(APIView):
    permission_classes = [IsAuthenticated]

    @swagger_auto_schema(
        operation_summary="Get authenticated user",
        operation_description="""
        This is a protected endpoint. A JWT must be provided in the reqeust header:
        Authorization: Bearer <access_token>
        Upon successful authorization, the requesting user will be authenticated and the endpoint
        returns the requesting user's User information.
        """,
        tags=['User'],
        security=[{'Bearer': []}],
        responses={
            200: openapi.Response("User retrieved", UserSerializer),
            404: "User not found."
        },
    )
    # GET AUTHENTICATED USER
    def get(self, request):
        user = request.user
        if not user:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)

        serializer = UserSerializer(user)
        return Response(serializer.data)

# Delete a user------------------------------------------------------------------------------------------------------------------
    @swagger_auto_schema(
        operation_summary="Delete authenticated user",
        operation_description="""
        This is a protected endpoint. A JWT must be provided in the request header:
        Authorization: Bearer <access_token>
        Upon successful authorization, the requesting user will be authenticated and deleted.
        """,
        tags=['User'],
        security=[{'Bearer': []}],
        responses={
            200: "User deleted successfully.",
            404: "User not found."
        },
    )
    # DELETE AUTHENTICATED USER
    def delete(self, request):
        user = request.user
        if not user:
            return Response({"error": "No user found."}, status=status.HTTP_404_NOT_FOUND)

        user.delete()
        return Response({"message": f"User '{user.email}' got deleted."}, status=status.HTTP_200_OK)


# Change password of a user------------------------------------------------------------------------------------------------------
class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    @swagger_auto_schema(
        operation_summary="Change the password of authenticated user",
        operation_description="""
        This is a protected endpoint. A JWT must be provided in the request header:
        Authorization: Bearer <access_token>
        Upon successful authorization, the password of the requesting user will be changed if:
         - old password is provided
         - old password matches the stored password
         - new password is provided
        """,
        request_body=openapi.Schema(
            type=openapi.TYPE_OBJECT,
            required=["old_password", "new_password"],
            properties={
                'old_password': openapi.Schema(type=openapi.TYPE_STRING, format='password'),
                'new_password': openapi.Schema(type=openapi.TYPE_STRING, format='password'),
            },
        ),
        tags=['User'],
        security=[{'Bearer': []}],
        responses={
            200: "Password was successfully changed.",
            400: "Old and new password are required.",
            403: "Old password is incorrect.",
            404: "User not found."
        },
    )
    # CHANGE PASSWORD OF AUTHENTICATED USER
    def patch(self, request):
        user = request.user
        old_password = request.data.get("old_password")
        new_password = request.data.get("new_password")
        if not user:
            return Response({"error": "No user found."}, status=status.HTTP_404_NOT_FOUND)

        if not old_password or not new_password:
            return Response({"error": "Old and new password are required."}, status=400)

        if not user.check_password(old_password):
            return Response({"error": "Old password is incorrect."}, status=403)

        user.set_password(new_password)
        user.save()
        return Response({"message": "Password changed successfully."}, status=200)

# AUTHENTICATION=================================================================================================================

# Login--------------------------------------------------------------------------------------------------------------------------


class LoginView(APIView):
    """
    This endpoint takes an email and password. When the email exists and the password matches the user,
    the endpoint will return an access_token and a refresh_token. The access_token can be used in 
    subsequent requests to secured enpooints to authorize the requester. It also gives the targeted
    endpoint the ability to identify the requester.
    The access_token expires after a certain time (can be viewe in settings.py), no matter if it was used or not.
    To issue a new access_token and refresh_token, an authorized request must be made to  Django's native refresh endpoint (see urls.py),
    providing the current refresh_token. That endoint provides a new access_token and a new refresh_token.

    """

    @swagger_auto_schema(
        operation_summary="Authenticate user and return JWT",
        operation_description="""
        This endpoint can be called to issue JWT (access_token & refresh_token).
        When successful, it return the requesters information as a User object, an access_token and a refresh_token.
        The user info as well as both tokens should be stored by the client to make subsequent authenticated requests.
        """,
        request_body=openapi.Schema(
            type=openapi.TYPE_OBJECT,
            required=["email", "password"],
            properties={
                "email": openapi.Schema(type=openapi.TYPE_STRING),
                "password": openapi.Schema(type=openapi.TYPE_STRING),
            },
        ),
        tags=['auth'],
        responses={
            200: openapi.Response(
                description="Login successful.",
                schema=LoginResponseSerializer(),
            ),
            401: "Unauthorized or invalid credentials.",
            403: "Account locked.",
        },
    )
    # LOGIN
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
            return Response({"error": "Invalid credentials."}, status=status.HTTP_401_UNAUTHORIZED)

        # Successful login
        user.login_attempts = 0
        user.is_locked = False
        user.last_login = timezone.now()
        user.save()

        if not isinstance(user, User):
            return Response({"error": "Invalid user type."}, status=status.HTTP_400_BAD_REQUEST)

        # Generate JWT
        refresh = RefreshToken.for_user(user)
        user_data = UserSerializer(user).data

        return Response({
            "user": user_data,
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }, status=status.HTTP_200_OK)

# Logout-------------------------------------------------------------------------------------------------------------------------


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    @swagger_auto_schema(
        operation_summary="Logout user by blacklisting refresh token",
        operation_description="""
        This is a protected endpoint. A JWT must be provided in the reqeust header:
        Authorization: Bearer <access_token>
        Upon successful authorization, the requesting user will be authenticated and the endpoint
        logs out the user by blacklisting their refresh token.
        The refresh token should be passed in the request body.

        If valid, the token is blacklisted and the user is effectively logged out.
        """,
        request_body=openapi.Schema(
            type=openapi.TYPE_OBJECT,
            required=["refresh"],
            properties={
                "refresh": openapi.Schema(type=openapi.TYPE_STRING, description="Refresh token to blacklist"),
            },
        ),
        tags=['auth'],
        security=[{'Bearer': []}],
        responses={
            205: openapi.Response(description="Successfully logged out."),
            400: "Missing or invalid refresh token.",
            401: "Unauthorized.",
            500: "Unexpected server error."
        }
    )
    # LOGOUT
    def post(self, request):

        # Fetches a valid refresh token
        refresh_token = request.data["refresh"]
        if not refresh_token:
            return Response({"error": "Refresh token is required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            token = RefreshToken(refresh_token)
            # Blacklists the provided refresh token which effectivlely loggs out the user
            token.blacklist()
            return Response({"message": "Successfully logged out."}, status=status.HTTP_205_RESET_CONTENT)

        except TokenError as e:
            return Response({"error": f"Token error: {str(e)}."}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({"error": f"Unexpected error: {str(e)}."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
