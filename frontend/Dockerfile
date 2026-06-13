FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application code
COPY . .

# Build application
RUN npm run build

# Expose port for preview
EXPOSE 5173

# Run dev server
CMD ["npm", "run", "dev"]
