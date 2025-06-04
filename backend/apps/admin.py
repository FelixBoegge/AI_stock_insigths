from django.contrib import admin
from django.apps import apps
from django.conf import settings
from django.contrib.admin.sites import site


class UUIDAdmin(admin.ModelAdmin):
    # Ensure the list_display includes only the 'id' field and then the model's fields
    def get_list_display(self, request):
        # Start with the default fields of the model, and prepend 'id'
        default_display = super().get_list_display(request)
        return ('id',) + default_display  # Add the 'id' (UUID) to the start

# Automatically register all models with the custom UUIDAdmin


def register_all_project_models():
    project_apps = [
        app for app in settings.INSTALLED_APPS if app.startswith('apps')]

    for model in apps.get_models():
        if model.__module__.split('.')[0] not in [app.split('.')[0] for app in project_apps]:
            continue  # Skip 3rd-party models like SimpleJWT

        if model in site._registry:
            continue  # Already registered

        try:
            # Register each model with UUIDAdmin dynamically
            admin_class = UUIDAdmin
            site.register(model, admin_class)
        except admin.sites.AlreadyRegistered:
            pass  # Skip models that are already registered


register_all_project_models()
