FROM node:22.21.1

WORKDIR /app

COPY package*.json ./
RUN npm install

RUN npm install lightningcss-linux-x64-gnu

COPY . .

RUN npx prisma generate

RUN rm -rf .next
RUN npm run build

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

EXPOSE 3000

RUN chmod +x docker-entrypoint.sh

ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["npm", "run", "start"]
