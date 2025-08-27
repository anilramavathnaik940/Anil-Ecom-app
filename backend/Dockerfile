FROM node:18

WORKDIR /app

# Copy dependency files and install
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Start backend
CMD ["npm", "start"]

EXPOSE 5000
