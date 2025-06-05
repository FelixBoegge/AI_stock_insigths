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
        operation_summary="Get all stocks of a particular user.",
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
                description="The ID of the user whose stocks you want to retrieve.",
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
                'user': openapi.Schema(type=openapi.TYPE_STRING),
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
        data['user'] = str(user.id)
        serializer = StockSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@swagger_auto_schema(methods=['get', 'post'], tags=["Favourite Stocks"])
@api_view(['GET', 'POST'])
def list_or_create_favourite_stocks(request, profile_id):
    """
    List or create favourite stocks for a specific user profile.
    """
    if request.method == 'GET':
        stocks = Stock.objects.filter(profile_id=profile_id)
        serializer = StockSerializer(stocks, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = StockSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(profile_id=profile_id)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
