FROM node:26-alpine

WORKDIR /usr/src/app

# Install pnpm globally with npm (pin to the major version you use locally)
RUN npm install -g pnpm@10

# Copy dependency files first to take advantage of layer caching
COPY package.json pnpm-lock.yaml ./

# Install dependencies, failing if the lockfile is out of date
RUN pnpm install --frozen-lockfile

# Copy the rest of the project
COPY . .

# Generate Prisma client
# RUN pnpm exec prisma generate

# Expose the port
EXPOSE 3000

CMD ["sh", "pnpm prisma generate && pnpm run start:dev"]