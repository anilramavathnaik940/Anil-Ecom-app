FROM node:18

WORKDIR /app

# Copy dependency files and install
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Build React app
RUN npm run build

# Serve with npx serve
CMD ["npx", "serve", "-s", "build"]

# Expose port used by 'serve'
EXPOSE 3000
