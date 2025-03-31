from django.urls import path
from . import views
from .company_views import (
    CompanyListView, CompanySearchView, CompanyDetailView,
    CompanyNewsView, CompanyHistoricalDataView
)

urlpatterns = [
    path('chatbot/query/', views.chatbot_query, name='chatbot-query'),
    path("companies/", CompanyListView.as_view(), name="company-list"),
    path("companies/search/", CompanySearchView.as_view(), name="company-search"),
    path("companies/<str:ticker>/", CompanyDetailView.as_view(), name="company-detail"),
    path("companies/<str:ticker>/news/", CompanyNewsView.as_view(), name="company-news"),
    path("companies/<str:ticker>/historical/", CompanyHistoricalDataView.as_view(), name="company-historical"),
]
