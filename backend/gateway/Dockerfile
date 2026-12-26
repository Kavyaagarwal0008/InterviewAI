FROM node:24-slim

WORKDIR /app
COPY package*.json ./
RUN npm install

WORKDIR /app/gateway
COPY gateway/package*.json ./
RUN npm install

WORKDIR /app
COPY gateway ./gateway
COPY shared ./shared

WORKDIR /app/gateway
EXPOSE 8000
CMD ["npm", "start"]
