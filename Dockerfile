FROM node:20-alpine

WORKDIR /app

# Instala dependências primeiro (cache layer)
COPY package*.json ./
RUN npm install

COPY . .

EXPOSE ${PORTA_APP:-3000}

CMD ["node", "src/servidor.js"]
