cp .env.example .env
djangosecret=$(python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())")
jwtsecret=$(python -c "import secrets; print(secrets.token_hex(32))")
sed -i "s/your_secret_key/${djangosecret}/" .env
sed -i "s/your_jwt_secret/${jwtsecret}/" .env