from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404

# openapi docs
from drf_yasg.utils import swagger_auto_schema

from yahoo_fin import stock_info as si
import yfinance as yf

# yahoo_fin API integration
@swagger_auto_schema(methods=['get'], tags=['yahoo finance'])
@api_view(['GET'])
def get_companies_list(request):
    """
    Retrieve a list of Dow Jones ticker symbols.
    Uses the `yahoo_fin` package to fetch current company tickers listed on the (eg.) Dow Jones index. Could be changed to S&P 500 or NASDAQ. 
    Returns a JSON response with the list of tickers.
    """

    # sp500 = si.tickers_sp500()
    dow = si.tickers_dow()
    # nasdaq = si.tickers_nasdaq()   
    return Response({
                    # "sp500": sp500,
                     "dow": dow,
                    #  "nasdaq": nasdaq
                     })


# yfinance API integration  
@swagger_auto_schema(methods=['get'], tags=['yahoo finance'])
@api_view(['GET'])
def search_companies(request):
    """
    Search for companies using a text query.

    The `query` parameter is required and should be passed as a URL query string.
    Returns a placeholder structure for company search results (actual logic not yet implemented).
    """

    query = request.GET.get('query', '')
    if not query:
        return Response({"error": "Query parameter is required"}, status=400)
    
    # Implement logic to search companies (e.g., using yfinance or other data sources)
    results = []  # Replace with actual search logic
    
    return Response({"results": results})


@swagger_auto_schema(methods=['get'], tags=['yahoo finance'])
@api_view(['GET'])
def get_company_details(request, ticker):
    """
    Fetch detailed information about a specific company by its stock ticker.

    Leverages the `yfinance` package to return metadata such as company name, market cap, sector, etc.
    """

    try:
        stock = yf.Ticker(ticker)
        data = stock.info
        return Response(data)
    except Exception as e:
        return Response({"error": str(e)}, status=500)


@swagger_auto_schema(methods=['get'], tags=['yahoo finance'])
@api_view(['GET'])
def get_company_news(request, ticker):
    """
    Retrieve the latest news articles related to a specific company ticker.

    Uses the `yfinance` API to provide headlines, sources, and timestamps.
    """

    try:
        stock = yf.Ticker(ticker)
        news = stock.news
        return Response(news)
    except Exception as e:
        return Response({"error": str(e)}, status=500)


@swagger_auto_schema(methods=['get'], tags=['yahoo finance'])
@api_view(['GET'])
def get_historical_data(request, ticker):
    """
    Get historical stock price data for a specific company ticker.

    You can optionally pass a `period` query parameter (e.g., `1mo`, `6mo`, `1y`, etc.).
    Returns time-series data including open, close, high, and low prices.
    """

    try:
        period = request.GET.get('period', '1mo')  # Default to 1 month
        stock = yf.Ticker(ticker)
        hist = stock.history(period=period)
        return Response(hist.to_json())
    except Exception as e:
        return Response({"error": str(e)}, status=500)

