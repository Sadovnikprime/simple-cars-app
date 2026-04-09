FROM node:22-alpine

WORKDIR /app

# Сначала копируем зависимости для кэширования слоев
COPY package*.json ./
RUN npm install

COPY . .

# Генерируем клиент Prisma
RUN npx prisma generate

EXPOSE 3000

# Команда: подождать БД, прокинуть схему и запустить сервер
CMD npx prisma db push && node server.js