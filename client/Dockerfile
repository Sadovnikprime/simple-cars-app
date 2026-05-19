FROM node:18-alpine

WORKDIR /app

COPY package.json ./
COPY build.mjs index.html server.js ./

RUN node build.mjs

EXPOSE 3000

CMD ["node", "server.js"]
