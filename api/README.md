# jobonger-server


```
# run server
python manage.py runserver_plus 

```

```
# jupyter notebook
python manage.py shell_plus --notebook

#-----------------#


import os 
os.environ["DJANGO_ALLOW_ASYNC_UNSAFE"] = "true"

import django
django.setup()
#-----------------#


# swagger
localhost:8000/api/schema/swagger-ui/#/

```


```
docker build -f "$(pwd)/Dockerfile" --tag jobonger_api_deploy:1.0 .
docker run -p 80:80 assignment_api_deploy:1.0
```