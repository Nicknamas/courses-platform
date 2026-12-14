FROM node:26.5-alpine as build

WORKDIR /app

COPY package*.json .

RUN npm ci

COPY index.html *.config.ts tsconfig*.json .env ./
COPY public public
COPY src src

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
