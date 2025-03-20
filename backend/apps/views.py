from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from .models import Profile, ProfileCompanyPreference
from .serializers import ProfileSerializer, CompanyPreferenceSerializer

import yfinance as yf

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
    
    
    
# yfinance API integration  
@api_view(['GET'])
def search_companies(request):
    query = request.GET.get('query', '')
    if not query:
        return Response({"error": "Query parameter is required"}, status=400)
    
    # Implement logic to search companies (e.g., using yfinance or other data sources)
    results = []  # Replace with actual search logic
    
    return Response({"results": results})

@api_view(['GET'])
def get_company_details(request, ticker):
    try:
        stock = yf.Ticker(ticker)
        data = stock.info
        return Response(data)
    except Exception as e:
        return Response({"error": str(e)}, status=500)

@api_view(['GET'])
def get_company_news(request, ticker):
    try:
        stock = yf.Ticker(ticker)
        news = stock.news
        return Response(news)
    except Exception as e:
        return Response({"error": str(e)}, status=500)

@api_view(['GET'])
def get_historical_data(request, ticker):
    try:
        period = request.GET.get('period', '1mo')  # Default to 1 month
        stock = yf.Ticker(ticker)
        hist = stock.history(period=period)
        return Response(hist.to_json())
    except Exception as e:
        return Response({"error": str(e)}, status=500)

    
    