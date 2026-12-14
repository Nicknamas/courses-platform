FROM node:26.5-alpine as build

WORKDIR /app

COPY package*.json .

RUN npm ci

COPY index.html *.config.ts tsconfig*.json ./
COPY public public
COPY src src

RUN npm run build

FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
