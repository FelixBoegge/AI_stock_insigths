from django.http import JsonResponse
from django.views import View
from yahoo_fin import stock_info as si
import requests

class CompanyListView(View):
    def get(self, request):
        sp500 = si.tickers_sp500()
        return JsonResponse({"companies": sp500})

class CompanySearchView(View):
    def get(self, request):
        query = request.GET.get("query", "").lower()
        sp500 = si.tickers_sp500()
        results = [ticker for ticker in sp500 if query in ticker.lower()]
        return JsonResponse({"results": results})

class CompanyDetailView(View):
    def get(self, request, ticker):
        try:
            data = {
                "ticker": ticker,
                "price": si.get_live_price(ticker),
                "summary": si.get_quote_table(ticker, dict_result=True)
            }
            return JsonResponse(data)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

class CompanyNewsView(View):
    def get(self, request, ticker):
        url = f"https://query1.finance.yahoo.com/v1/finance/search?q={ticker}"
        response = requests.get(url)

        if response.status_code == 200:
            try:
                return JsonResponse(response.json())
            except ValueError as e:
                # Log or handle JSON decoding errors
                return JsonResponse({"error": "Failed to decode news data", "details": str(e)}, status=500)
        else:
            # Log response details for debugging
            return JsonResponse({
                "error": f"Failed to fetch news. Status code: {response.status_code}",
                "response": response.text
            }, status=400)

class CompanyHistoricalDataView(View):
    def get(self, request, ticker):
        try:
            data = si.get_data(ticker)
            return JsonResponse(data.to_dict(orient="records"), safe=False)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)
