from rest_framework.decorators import api_view
from rest_framework.response import Response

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
