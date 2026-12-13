FROM node:22

WORKDIR /usr/local/app/

COPY package*.json ./

RUN npm ci 

COPY . .

RUN npx prisma generate


EXPOSE 3000

CMD [ "npm", "run", "dev" ]