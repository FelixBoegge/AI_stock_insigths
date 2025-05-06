import os
from pathlib import Path

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# SECURITY WARNING: keep the secret key used in production secret!
# It's important to set the SECRET_KEY as an environment variable in production for security purposes.
SECRET_KEY = 'django-insecure-oy4)ljd-1l^9xf$cut62ljh#jrqx5=$uvy_cuj#=nuv$bi_g+('  # In production, use an environment variable.

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = True  # Set to False in production.
# For production, make sure ALLOWED_HOSTS is set appropriately.
ALLOWED_HOSTS = ['*']  # It's better to specify your production domain here (e.g., ['yourdomain.com'])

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
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
    'corsheaders.middleware.CorsMiddleware',  # Optional: if using CORS
]

ROOT_URLCONF = 'backend.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [], # [BASE_DIR / 'templates']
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

WSGI_APPLICATION = 'backend.wsgi.application'

# Database
# Ensure you're connecting to PostgreSQL with the proper credentials.
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'aisi_db',
        'USER': 'postgres',
        'PASSWORD': 'letmein11',
        'HOST': 'localhost',  # This matches your Docker setup, make sure `db` matches the service name.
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
        'rest_framework.permissions.AllowAny',  # Default permission class can be changed depending on requirements.
    ],
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',  # Adjust authentication methods as needed
        'rest_framework.authentication.BasicAuthentication',
    ],
}

# Add other optional settings here as necessary, such as logging, CORS, etc.
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",  # Frontend running locally
]
CORS_ALLOW_CREDENTIALS = True



# Default primary key field type
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
