FROM node:22-slim
WORKDIR /app
COPY . .
ENV HUSKY=0
RUN npm ci
RUN npm run build
ENV NODE_ENV=production
CMD ["node_modules/.bin/next", "start", "-p", "3005"]
