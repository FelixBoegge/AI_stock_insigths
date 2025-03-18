from django.urls import path
from . import views

urlpatterns = [
    path('chatbot/query/', views.chatbot_query, name='chatbot-query'),
    
    # User Profile Endpoints
    path('v1/profiles/<uuid:profile_id>/', views.get_or_update_user_profile, name='user-profile'),

    # Company Preferences Endpoints
    path('v1/profiles/<uuid:profile_id>/company-preferences/', views.list_or_create_company_preferences, name='company-preferences-list-create'),
    path('v1/profiles/<uuid:profile_id>/company-preferences/<int:preference_id>/', views.update_or_delete_company_preference, name='company-preference-update-delete'),
]

