# Use official Python image
FROM python:3.11

# Set working directory
WORKDIR /app

# Install wheel
# RUN pip install --no-cache-dir wheel
RUN pip install --upgrade pip setuptools wheel

# Copy and install dependencies
COPY requirements.txt requirements.txt
RUN pip install --upgrade pip setuptools wheel
RUN pip install --no-cache-dir -r requirements.txt

# Freeze installed packages to a lock file (optional but useful)
RUN pip freeze > requirements.lock.txt

# Copy project files
COPY . .

# Collect static files
RUN python manage.py collectstatic --noinput

# Expose port
EXPOSE 8000

# Run Django server
CMD ["bash", "-c", "python manage.py migrate && python manage.py loaddata fixtures/mock_data.json && gunicorn backend.wsgi:application --bind 0.0.0.0:8000"]
