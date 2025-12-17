# Simple Dockerfile for Django + Gunicorn
FROM python:3.11-slim
ENV PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt
COPY . /app/
# collectstatic will place files under /app/staticfiles
RUN python manage.py collectstatic --noinput || true
EXPOSE 8000
CMD ["gunicorn", "pinokyoshop.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3"]
