# profile_views.py

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from django.shortcuts import get_object_or_404
from drf_yasg.utils import swagger_auto_schema

from .models import User, Profile, ProfileCompanyPreference
from .serializers import ProfileSerializer, CompanyPreferenceSerializer


class ProfileView(APIView):

    # Get all Profiles for a specific User
    @swagger_auto_schema(
        operation_summary="Get all profiles of a user",
        operation_description="""
        Retrieve all investment profiles associated with a specific user.

        > 🔒 **Authentication Note:**  
        > For now, the user ID must be explicitly included in the request body.  
        > In future implementations, this will be handled via authentication mechanisms.

        ### 📝 Request Format

        Pass the user ID as a JSON object in the request body:

        ```json
        {
        "user": "Required – User ID as a string"
        }
        ```
        """,
        tags=["Profiles"],
        responses={200: ProfileSerializer(many=True),
                   404: "Not Found – Profile with the given ID does not exist."},
    )
    def get(self, request):
        user_id = request.data.get("user")
        print(user_id)
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

        profiles = Profile.objects.filter(user=user)
        serializer = ProfileSerializer(profiles, many=True)
        return Response(serializer.data)

    # Create a Profile
    @swagger_auto_schema(
        operation_summary="Create a new profile",
        operation_description="""
        Create a new investment profile for a user.

        > 🔒 **Note:** Authentication is not yet implemented — for now, the `user` field must be explicitly passed in the request body.

        ### 📝 Request Body

        Provide a JSON object with the following fields:

        ```json
        {
        "profile_name": "Optional",
        "location": "Optional",
        "risk_appetite": "Optional",
        "investment_time_horizon": "Optional",
        "esg_preferences": "Optional",
        "stock_types": "Optional",
        "user": "Required – User ID as string"
        }
        ```
        
        Only the user field is required at this stage.   
        'Created-at' and 'updated-at' fields will automatically added to the object.
        """,
        request_body=ProfileSerializer,
        tags=["Profiles"],
        responses={201: ProfileSerializer,
                   400: "Bad Request – Validation failed or input was malformed",
                   404: "Not Found – Profile with the given ID does not exist. "},
    )
    def post(self, request):
        user_id = request.data.get("user")
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = ProfileSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ProfileDetailView(APIView):

    # Update profile by profile ID
    @swagger_auto_schema(
        operation_summary="Edit a profile",
        operation_description="""
        Update an existing investment profile by its ID.

        > 🔒 **Authentication Note:** Currently, profile ownership is verified via the `user` field in the request body. In production, this will be handled through authentication.

        ### 📝 Request Body

        Provide a JSON object containing **any fields you wish to update**:

        ```json
        {
        "profile_name": "Optional",
        "location": "Optional",
        "risk_appetite": "Optional",
        "investment_time_horizon": "Optional",
        "esg_preferences": "Optional",
        "stock_types": "Optional",
        "user": "Required – Must match the profile's current owner"
        }
        ```
        
        You can include one or more fields; all are optional except user, which is required to validate ownership.
        Partial updates are supported.
        """,
        request_body=ProfileSerializer,
        tags=["Profiles"],
        responses={200: ProfileSerializer,
                   400: "Bad Request – Validation failed or input was malformed",
                   403: "Forbidden – The profile does not belong to the provided user.",
                   404: "Not Found – Profile with the given ID does not exist. "}
    )
    def put(self, request, profile_id):
        try:
            profile = Profile.objects.get(id=profile_id)
        except Profile.DoesNotExist:
            return Response({"error": "Profile not found"}, status=status.HTTP_404_NOT_FOUND)

        # Make sure this user owns the profile
        if str(profile.user.id) != str(request.data.get("user")):
            return Response({"error": "Not your profile"}, status=status.HTTP_403_FORBIDDEN)

        serializer = ProfileSerializer(
            profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # Delete profile by profile ID
    @swagger_auto_schema(
        operation_summary="Delete a profile",
        operation_description="""
        Delete an existing user profile by its unique `profile_id`.

        > ⚠️ **Important:** This action is only permitted if the `user` in the request body matches the owner of the profile.  
        > In future versions, this check will be handled via authentication instead of passing the user ID manually.

        ### 🔐 Request Format

        Include the `user` field in the request body to verify ownership:

        ```json
        {
        "user": "Required – User ID as a string"
        }
        ```
        """,
        tags=["Profiles"],
        responses={204: "Profile deleted",
                   403: "Forbidden – The profile does not belong to the provided user.",
                   404: "Not Found – Profile with the given ID does not exist. "}
    )
    def delete(self, request, profile_id):
        try:
            profile = Profile.objects.get(id=profile_id)
        except Profile.DoesNotExist:
            return Response({"error": "Profile not found"}, status=status.HTTP_404_NOT_FOUND)

        # Make sure this user owns the profile
        if str(profile.user.id) != str(request.data.get("user")):
            return Response({"error": "Not your profile"}, status=status.HTTP_403_FORBIDDEN)

        profile.delete()
        return Response({"message": "Profile deleted"}, status=status.HTTP_204_NO_CONTENT)


# Get or Update User Profile
@swagger_auto_schema(methods=['get', 'put'], tags=['User profile'])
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
        serializer = ProfileSerializer(
            profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# List or Create Company Preferences
@swagger_auto_schema(methods=['get', 'post'], tags=['company_preferences'])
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
        request.data['profile'] = profile_id
        serializer = CompanyPreferenceSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Update or Delete a Company Preference
@swagger_auto_schema(methods=['put', 'delete'], tags=['company_preferences'])
@api_view(['PUT', 'DELETE'])
def update_or_delete_company_preference(request, profile_id, preference_id):
    try:
        preference = ProfileCompanyPreference.objects.get(
            id=preference_id, profile_id=profile_id)
    except ProfileCompanyPreference.DoesNotExist:
        return Response({"error": "Preference not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = CompanyPreferenceSerializer(
            preference, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        preference.delete()
        return Response({"message": "Preference deleted"}, status=status.HTTP_204_NO_CONTENT)
