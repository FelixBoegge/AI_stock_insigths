from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404

from yahoo_fin import stock_info as si
import yfinance as yf

# yahoo_fin API integration
@api_view(['GET'])
def get_companies_list(request):
    # sp500 = si.tickers_sp500()
    dow = si.tickers_dow()
    # nasdaq = si.tickers_nasdaq()   
    return Response({
                    # "sp500": sp500,
                     "dow": dow,
                    #  "nasdaq": nasdaq
                     })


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

