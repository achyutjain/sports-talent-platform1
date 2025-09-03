FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npx prisma generate || true
RUN chmod +x ./start.sh
EXPOSE 4000
CMD ["./start.sh"]
