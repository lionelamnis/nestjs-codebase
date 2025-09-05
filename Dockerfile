FROM node:22-alpine as dependencies
WORKDIR /app
COPY package.json tsconfig.json ./
RUN npm install --pure-lockfile
COPY ./src ./src
RUN npm run build

FROM node:22-alpine as builder
WORKDIR /app
COPY package.json tsconfig.json ./
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/dist ./dist

EXPOSE 9092
CMD ["node", "dist/main"]


