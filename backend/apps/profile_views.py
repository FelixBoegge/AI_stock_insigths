# profile_views.py

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from drf_yasg.utils import swagger_auto_schema

from .models import Profile, ProfileCompanyPreference
from .serializers import ProfileSerializer, CompanyPreferenceSerializer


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
        serializer = ProfileSerializer(profile, data=request.data, partial=True)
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
