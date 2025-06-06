from rest_framework.decorators import api_view
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from drf_yasg import openapi
from drf_yasg.utils import swagger_auto_schema

from .models import User, Stock
from .serializers import StockSerializer

class StockView(APIView):
    # Get all Stocks for a specific User
    @swagger_auto_schema(
        operation_summary="Get all favourite stocks of a particular user.",
        operation_description="""
        Retrieve all stocks associated with a specific user.

        Example: GET /api/stocks/{user_id}/

        Returns a list of stock objects for the specified user.
        """,
        tags=["Stock"],
        manual_parameters=[
            openapi.Parameter(
                name="user_id",
                in_=openapi.IN_PATH,
                description="The ID of the user whose favourite stocks you want to retrieve.",
                type=openapi.TYPE_STRING,
                required=True
            ),
        ],
        responses={
            200: StockSerializer(many=True),
            404: "Not Found – User with the given ID does not exist."
        }
    )
    def get(self, request, user_id):
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": f"User with ID:{user_id} not found"}, status=status.HTTP_404_NOT_FOUND)

        stocks = Stock.objects.filter(user=user)
        serializer = StockSerializer(stocks, many=True)
        return Response(serializer.data)

    # Create a Stock
    @swagger_auto_schema(
        operation_summary="Create a new stock for a particular user.",
        operation_description="""
        Create a new stock for a user.

        Request body example:
        {
            "name": "Apple Inc.",
            "short_version": "AAPL",
            "user": "user-uuid"
        }
        """,
        request_body=openapi.Schema(
            type=openapi.TYPE_OBJECT,
            required=["user", "name", "short_version"],
            properties={
                'user_id': openapi.Schema(type=openapi.TYPE_STRING),
                'name': openapi.Schema(type=openapi.TYPE_STRING),
                'short_version': openapi.Schema(type=openapi.TYPE_STRING),
            },
        ),
        tags=["Stock"],
        responses={201: StockSerializer,
                   400: "Bad Request – Validation failed or input was malformed",
                   404: "Not Found – User with the given ID does not exist."},
    )
    def post(self, request, user_id):
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": f"User with ID:{user_id} not found"}, status=status.HTTP_404_NOT_FOUND)

        data = request.data.copy()
        serializer = StockSerializer(data=data)
        if serializer.is_valid():
            serializer.save(user=user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class StockDetailView(APIView):
    @swagger_auto_schema(
        operation_summary="Delete a specific stock for a user.",
        operation_description="""
        Delete a specific stock associated with a user.

        Example: DELETE /api/stocks/{user_id}/{stock_id}/

        Returns a success message if the stock was deleted.
        """,
        tags=["Stock"],
        manual_parameters=[
            openapi.Parameter(
                name="user_id",
                in_=openapi.IN_PATH,
                description="The ID of the user whose stock you want to delete.",
                type=openapi.TYPE_STRING,
                required=True
            ),
            openapi.Parameter(
                name="stock_id",
                in_=openapi.IN_PATH,
                description="The ID of the stock to delete.",
                type=openapi.TYPE_STRING,
                required=True
            ),
        ],
        responses={
            204: "No Content – Stock deleted successfully.",
            404: "Not Found – User or stock with the given ID/name does not exist."
        }
    )
    def delete(self, request, user_id, stock_id):
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": f"User with ID:{user_id} not found"}, status=status.HTTP_404_NOT_FOUND)

        try:
            stock = Stock.objects.get(user=user, id=stock_id)
            stock.delete()
            return Response({"message": "Stock deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        except Stock.DoesNotExist:
            return Response({"error": f"Stock with name '{stock.name}' not found for user {user_id}"}, status=status.HTTP_404_NOT_FOUND)
        