FROM node:22.21.1

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma
RUN npm install

RUN npm install lightningcss-linux-x64-gnu

COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

EXPOSE 3000

RUN chmod +x docker-entrypoint.sh

ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["npm", "run", "start"]
