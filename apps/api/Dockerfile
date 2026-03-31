# Use Node LTS as base
FROM node:22-alpine
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

# Set working directory
WORKDIR /app

# Copy all files
COPY . .

# Install all dependencies (simplified for reliability)
RUN pnpm install

# Build the project (including dependencies)
RUN pnpm turbo run build --filter=api...

# Don't run production as root (optional but recommended)
RUN adduser -S node-user && chown -R node-user: /app
USER node-user

# Port must match what was mapped in docker-compose (4321)
# The PORT env var is passed from docker-compose.yml

CMD ["pnpm", "start", "--filter", "api"]
