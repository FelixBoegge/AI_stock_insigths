from django.contrib import admin
from django.apps import apps
from django.contrib.admin.sites import site

class UUIDAdmin(admin.ModelAdmin):
    # Ensure the list_display includes only the 'id' field and then the model's fields
    def get_list_display(self, request):
        # Start with the default fields of the model, and prepend 'id'
        default_display = super().get_list_display(request)
        return ('id',) + default_display  # Add the 'id' (UUID) to the start

# Automatically register all models with the custom UUIDAdmin
def register_all_models():
    for model in apps.get_models():
        try:
            # Register each model with UUIDAdmin dynamically
            admin_class = UUIDAdmin
            site.register(model, admin_class)
        except admin.sites.AlreadyRegistered:
            pass  # Skip models that are already registered

register_all_models()
