FROM python:3.9-slim-buster

ADD backend/requirements.txt /app/requirements.txt

RUN pip install -r /app/requirements.txt

ADD backend /app

WORKDIR /app

CMD [ "python","app.py" ]