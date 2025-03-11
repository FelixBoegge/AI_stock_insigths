from django.db import models

class StockQuery(models.Model):
    user_query = models.TextField()
    response = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
