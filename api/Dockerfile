FROM python:3.11-slim

RUN python -m pip install --upgrade pip && \
    apt-get update && \
    apt-get install -y libgl1-mesa-dev && \
    apt-get install -y libgtk2.0-dev && \
    apt-get install -y default-libmysqlclient-dev && \
    apt-get install -y build-essential && \
    rm -rf /var/lib/apt/lists/* && \
    apt-get purge --auto-remove && \
    apt-get clean

COPY ./requirements.txt ./src/requirements.txt

RUN pip install --trusted-host pypi.python.org --trusted-host files.pythonhosted.org --trusted-host pypi.org --upgrade pip
RUN pip3 install --no-cache-dir -r ./src/requirements.txt


COPY ./ ./src

WORKDIR /src

EXPOSE 80

ENV STAGE=PROD

RUN ["chmod", "+x", "run_gunicorn.sh"]
CMD ["sh", "run_gunicorn.sh"]