from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from . import views
from . import views_company
from . import views_profile
from . import views_chatSession
from . import views_user
from . import views_stock


urlpatterns = [
    # Chatbot Endpoints
    path('chatbot/query/', views.chatbot_query, name='chatbot-query'),
    path('chatbot/query/<uuid:session_id>/',
         views.chatbot_query, name='chatbot-query-session'),

    # User Enpoints/ Login/ Logout
    path('v1/register/', views_user.UserView.as_view(), name='register'),
    path('v1/user-detail/',
         views_user.UserDetailView.as_view(), name='user-detail'),
    path('v1/change-password/', views_user.ChangePasswordView.as_view(),
         name='change-password'),
    path('v1/auth/login/', views_user.LoginView.as_view(), name='login'),
    path('v1/auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('v1/auth/logout/', views_user.LogoutView.as_view(), name='logout'),


    # User Profile Endpoints
    path('v1/profile/<uuid:user_id>/',
         views_profile.ProfileView.as_view(), name='profile-list-create'),
    path('v1/profile/edit-delete/<uuid:profile_id>/',
         views_profile.ProfileDetailView.as_view(), name='profile-edit-delete'),

    # Company Preferences Endpoints
    path('v1/profiles/<uuid:profile_id>/company-preferences/',
         views_profile.list_or_create_company_preferences, name='company-preferences-list-create'),
    path('v1/profiles/<uuid:profile_id>/company-preferences/<int:preference_id>/',
         views_profile.update_or_delete_company_preference, name='company-preference-update-delete'),

    # User Favourite Stocks Endpoints
    path('v1/stocks/<uuid:user_id>/',
         views_stock.StockView.as_view(), name='favourite-stocks-list-create'),
     path('v1/stocks/<uuid:user_id>/<uuid:stock_id>/',
           views_stock.StockDetailView.as_view(), name='favourite-stock-delete'),

    # yfinance Endpoints
    path("v1/companies/", views_company.get_companies_list, name="company-list"),
    path('v1/companies/search/', views_company.search_companies,
         name='search-companies'),
    path('v1/companies/<str:ticker>/',
         views_company.get_company_details, name='company-details'),
    path('v1/companies/<str:ticker>/news/',
         views_company.get_company_news, name='company-news'),
    path('v1/companies/<str:ticker>/historical/',
         views_company.get_historical_data, name='company-historical-data'),


    # Chat history Endpoints
    path('v1/chatbot/sessions/<uuid:user_id>/',
         views_chatSession.ChatSessionView.as_view(), name='get_all_chat_sessions'),
    path('v1/chatbot/sessions/', views_chatSession.ChatSessionView.as_view(),
         name='start_chat_session'),
    path('v1/chatbot/sessions/<uuid:session_id>/messages/',
         views_chatSession.ChatMessageView.as_view(), name='get_chat_history'),
    path('v1/chatbot/sessions/delete/<uuid:session_id>/',
         views_chatSession.ChatSessionDetailView.as_view(), name='delete_chat_session'),
]
