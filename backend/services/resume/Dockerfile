FROM node:24-slim

WORKDIR /app

COPY package*json ./

RUN npm install

COPY ./services/resume/package*json ./services/resume/

RUN cd services/resume && npm install

COPY services/resume ./services/resume

COPY shared ./shared

WORKDIR /app/services/resume

RUN mkdir -p uploads

EXPOSE 8002

CMD [ "npm","start" ]

