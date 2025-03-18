from django.contrib import admin
from .models import *

admin.site.register(StockQuery)
admin.site.register(User)
admin.site.register(Profile)
admin.site.register(Company)
admin.site.register(ProfileCompanyPreference)
