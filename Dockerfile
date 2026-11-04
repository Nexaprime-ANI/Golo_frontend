# --- BUILD STAGE ---
FROM node:20-bookworm-slim AS builder

ENV DEBIAN_FRONTEND=noninteractive
WORKDIR /app

# Install minimal build tools for native modules
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    build-essential \
    git \
    && rm -rf /var/lib/apt/lists/*

ENV npm_config_python=/usr/bin/python3

# Copy package management files first for better caching
COPY package.json package-lock.json ./
RUN npm ci

# COPY ALL source files into the builder layer BEFORE running the build step
COPY . .
RUN npm run build

# --- PRODUCTION RUNTIME STAGE ---
FROM node:20-bookworm-slim AS runner

ENV NODE_ENV=production
WORKDIR /app

# Setup application user profile
RUN groupadd -r app && useradd -r -g app -s /sbin/nologin app

# Install production health check utilities
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Copy tracking configurations and node modules from the builder source
COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/node_modules ./node_modules

# Verify and safely copy build distributions if they exist
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/scripts ./scripts

# Use a wildcard copy pattern to prevent build failures if scripts are located inside a subdirectory
COPY --from=builder /app/*merchant*.js ./

# Clean up development environments
RUN npm prune --omit=dev && npm cache clean --force

# Set safe runtime ownership
RUN chown -R app:app /app
USER app

EXPOSE 3002

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
    CMD curl -f http://localhost:3002/ || exit 1

CMD ["node", "dist/main.js"]
