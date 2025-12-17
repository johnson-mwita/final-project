import os
import sys
from pathlib import Path
import django

# Ensure project root is on sys.path so the `pinokyoshop` package can be imported
PROJECT_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT_ROOT))

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'pinokyoshop.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

USERNAME = 'admin'
EMAIL = 'admin@example.com'
PASSWORD = 'AdminPass123'

if not User.objects.filter(username=USERNAME).exists():
    User.objects.create_superuser(USERNAME, EMAIL, PASSWORD)
    print(f'created admin: {USERNAME} / {PASSWORD}')
else:
    u = User.objects.get(username=USERNAME)
    u.set_password(PASSWORD)
    u.save()
    print(f'admin exists; password reset to: {USERNAME} / {PASSWORD}')
