import os
from pathlib import Path
from datetime import timedelta

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# SECURITY WARNING: keep the secret key used in production secret!
# It's important to set the SECRET_KEY as an environment variable in production for security purposes.
# In production, use an environment variable.
SECRET_KEY = 'django-insecure-oy4)ljd-1l^9xf$cut62ljh#jrqx5=$uvy_cuj#=nuv$bi_g+('

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = True  # Set to False in production.
# For production, make sure ALLOWED_HOSTS is set appropriately.
# It's better to specify your production domain here (e.g., ['yourdomain.com'])
ALLOWED_HOSTS = ['*']

# Application definition
INSTALLED_APPS = [
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    "django.contrib.admin",
    "rest_framework",  # Make sure Django REST framework is installed for API endpoints
    'apps',  # Your app should be included here, replace with actual app name if needed
    'drf_yasg',  # Optional: for API documentation
    'corsheaders',  # Optional: for handling CORS if your frontend is on a different domain
    # Enable token blacklisting for logout
    # Enable token blacklisting (for logout)
    'rest_framework_simplejwt.token_blacklist',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # Must be at the top
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'backend.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],  # [BASE_DIR / 'templates']
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'aisi.wsgi.application'

# Database
# Ensure you're connecting to PostgreSQL with the proper credentials.
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'aisi_db',
        'USER': 'postgres',
        'PASSWORD': 'postgres',
        # This matches your Docker setup, make sure `db` matches the service name.
        'HOST': 'db',
        'PORT': 5432,
    }
}

# Password validation
# These validators are useful for enforcing password policies.
AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]

# Internationalization
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'  # Change to a relevant time zone if required.
USE_I18N = True
USE_TZ = True

# Static files (CSS, JavaScript, Images)
STATIC_URL = 'static/'
STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')

# Media files (if you're uploading files via the API, you'll need to handle media)
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'  # Store uploaded files in the media folder.

# REST Framework Configuration (Optional)
REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        # Default permission class can be changed depending on requirements.
        'rest_framework.permissions.AllowAny',
    ],
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',  # JWT Authentication
        # Adjust authentication methods as needed
        # 'rest_framework.authentication.SessionAuthentication',
        # 'rest_framework.authentication.BasicAuthentication',
    ],
}

# Set the User model as the user class for authentication
AUTH_USER_MODEL = "apps.User"

# JWT Settings
SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=15),
    "REFRESH_TOKEN_LIFETIME": timedelta(days=1),
    "ROTATE_REFRESH_TOKENS": True,
    "BLACKLIST_AFTER_ROTATION": True,
    "ALGORITHM": "HS256",
    "AUTH_HEADER_TYPES": ("Bearer",),
    "AUTH_TOKEN_CLASSES": ("rest_framework_simplejwt.tokens.AccessToken",),
    "TOKEN_BLACKLIST_ENABLED": True,
}

# CORS Settings
CORS_ALLOW_ALL_ORIGINS = True  # REMOVE THIS IN PRODUCTION
CORS_ALLOW_CREDENTIALS = True
CORS_ALLOW_METHODS = [
    'DELETE',
    'GET',
    'OPTIONS',
    'PATCH',
    'POST',
    'PUT',
]
CORS_ALLOW_HEADERS = [
    'accept',
    'accept-encoding',
    'authorization',
    'content-type',
    'dnt',
    'origin',
    'user-agent',
    'x-csrftoken',
    'x-requested-with',
]

CORS_EXPOSE_HEADERS = [
    "Content-Type",
    "X-CSRFToken",
]

CSRF_TRUSTED_ORIGINS = [
    "http://localhost:3000",  # Important if using CSRF
]

# Ensure CSRF cookie is set
CSRF_COOKIE_SECURE = False  # Set to True in production
CSRF_COOKIE_HTTPONLY = False
CSRF_COOKIE_SAMESITE = 'Lax'

# Default primary key field type
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

APPEND_SLASH = False

# SWAGGER settings
SWAGGER_SETTINGS = {
    'SECURITY_DEFINITIONS': {
        'Bearer': {
            'type': 'apiKey',
            'name': 'Authorization',
            'in': 'header',
            'description': 'JWT Authorization header. Example: "Bearer <your_token>"',
        }
    },
    'SECURITY_REQUIREMENTS': [{'Bearer': []}],  # <-- Optional, but recommended
    'USE_SESSION_AUTH': False,  # <-- Important to hide default login
}
