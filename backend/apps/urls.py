from django.urls import path
from . import views
from . import company_views
from . import profile_views

urlpatterns = [
    path('chatbot/query', views.chatbot_query, name='chatbot-query'),
    path('chatbot/query/<uuid:session_id>',
         views.chatbot_query, name='chatbot-query-session'),

    # User Profile Endpoints
    path('v1/profile/', profile_views.ProfileView.as_view(),
         name='profile-list-create'),
    path('v1/profile/<uuid:profile_id>/',
         profile_views.ProfileDetailView.as_view(), name='profile-edit-delete'),


    path('v1/profiles/<uuid:profile_id>/',
         profile_views.get_or_update_user_profile, name='user-profile'),

    # Company Preferences Endpoints
    path('v1/profiles/<uuid:profile_id>/company-preferences/',
         profile_views.list_or_create_company_preferences, name='company-preferences-list-create'),
    path('v1/profiles/<uuid:profile_id>/company-preferences/<int:preference_id>/',
         profile_views.update_or_delete_company_preference, name='company-preference-update-delete'),


    # yfinance Endpoints
    path("v1/companies/", company_views.get_companies_list, name="company-list"),
    path('v1/companies/search/', company_views.search_companies,
         name='search-companies'),
    path('v1/companies/<str:ticker>/',
         company_views.get_company_details, name='company-details'),
    path('v1/companies/<str:ticker>/news/',
         company_views.get_company_news, name='company-news'),
    path('v1/companies/<str:ticker>/historical/',
         company_views.get_historical_data, name='company-historical-data'),


    # Chat history Endpoints
    path('v1/chatbot/sessions/', views.start_chat_session,
         name='start_chat_session'),
    path('v1/chatbot/sessions/<uuid:session_id>/messages/',
         views.get_chat_history, name='get_chat_history'),
    path('v1/chatbot/sessions/<uuid:user_id>/',
         views.get_all_chat_sessions, name='get_all_chat_sessions'),
    path('v1/chatbot/sessions/<uuid:session_id>/',
         views.delete_chat_session, name='delete_chat_session'),

]
