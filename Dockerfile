FROM node:22-alpine
WORKDIR /usr/src/app

RUN apk add --no-cache python3 make g++ openssl libc6-compat

ENV PYTHON=/usr/bin/python3

EXPOSE 3000
EXPOSE 5555