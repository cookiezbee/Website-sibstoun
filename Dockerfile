FROM node:25-alpine AS build

WORKDIR /app

COPY website/package.json website/package-lock.json* ./
RUN npm install

COPY website/ .

ARG APP_VERSION=1.0.0
ARG COMPANY_UUID=
RUN test -n "$COMPANY_UUID"
ENV VITE_APP_VERSION=${APP_VERSION}
ENV VITE_COMPANY_UUID=${COMPANY_UUID}

RUN npm run build

FROM node:25-alpine

WORKDIR /app

RUN npm install -g serve

COPY --from=build /app/dist ./dist

EXPOSE 3000

ARG APP_VERSION=1.0.0
ENV APP_VERSION=${APP_VERSION}
ENV VITE_APP_VERSION=${APP_VERSION}

CMD ["serve", "-s", "dist", "-l", "3000"]
