Deployment notes

This project includes a minimal Docker + Gunicorn setup and recommendations for making the app production-ready.

Quick local Docker (uses Postgres service):

```bash
# copy example env and edit
cp .env.example .env
# build and start
docker-compose up --build
# run migrations in the container
docker-compose exec web python manage.py migrate
# create a superuser
docker-compose exec web python manage.py createsuperuser
```

Key changes applied:
- `settings.py` reads secret, debug, allowed hosts and CSRF trusted origins from environment variables.
- WhiteNoise enabled for efficient static file serving.
- `requirements.txt` added with `gunicorn`, `whitenoise`, and `dj-database-url`.
- `Dockerfile` and `docker-compose.yml` included for containerized deployment.

Notes & next steps:
- In production, set `DJANGO_DEBUG=False` and a strong `DJANGO_SECRET_KEY`.
- Consider using a managed database (RDS, Cloud SQL) and an object store (S3) for media files.
- Add HTTPS termination (nginx, load balancer) and caching (Redis) for better scalability.
