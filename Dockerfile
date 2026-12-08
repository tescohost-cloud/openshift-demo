FROM node:20-alpine
WORKDIR /usr/src/app
# Install dependencies first
COPY package*.json ./
RUN npm ci --only=production
# Copy app code
COPY app.js ./
EXPOSE 3000
CMD ["npm", "start"]
