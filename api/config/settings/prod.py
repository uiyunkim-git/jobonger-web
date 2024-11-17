import os

import environ

from config.settings.common import *
from config.settings.logging import *
from config.settings.rest_framework import *

os.environ['STAGE'] = "PROD"
DEBUG = False


env_path = os.path.join(PROJECT_ROOT, ".env")
if os.path.exists(env_path):
    env = environ.Env(
        # set casting, default value
        DEBUG=False
    )
    environ.Env.read_env(env_path)

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.mysql",
        "NAME": os.environ.get("DB_NAME", ""),
        "HOST": os.environ.get("DB_HOSTNAME", ""),
        "USER": os.environ.get("DB_USERNAME", ""),
        "PASSWORD": os.environ.get("DB_PASSWORD", ""),
        "PORT": os.environ.get("DB_PORT", 3306),
        "CONN_MAX_AGE": 60,
        "OPTIONS": {"charset": "utf8mb4"},
        "TEST": {
            "CHARSET": "utf8mb4",
            "COLLATION": "utf8mb4_general_ci",
        },
    }
}
