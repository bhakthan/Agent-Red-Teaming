FROM node:20-alpine

# Install Python for Azure SDK integration
RUN apk add --no-cache python3 py3-pip

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Install Python dependencies for red team runner
RUN pip3 install --break-system-packages azure-ai-projects azure-identity

EXPOSE 3001

CMD ["npm", "run", "dev"]
