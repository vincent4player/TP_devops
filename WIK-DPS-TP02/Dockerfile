FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src/ ./src/
RUN npx tsc
RUN addgroup -S appgroup && adduser -S vincent -G appgroup
USER vincent
EXPOSE 8080
CMD ["node", "build/index.js"]