# ---------- Builder ----------
FROM node:20-bookworm-slim AS builder

WORKDIR /app

# Copy dependency manifests first to improve Docker layer caching
COPY package.json package-lock.json ./

# Cache npm downloads between builds when BuildKit cache mounts are supported
RUN --mount=type=cache,target=/root/.npm npm ci

# Copy application source
COPY . .

# Next.js public environment variables supplied during build
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

ARG NEXT_PUBLIC_APP_BASE_PATH
ENV NEXT_PUBLIC_APP_BASE_PATH=${NEXT_PUBLIC_APP_BASE_PATH}

ARG INTERNAL_BACKEND_URL
ENV INTERNAL_BACKEND_URL=${INTERNAL_BACKEND_URL}

RUN npm run build


# ---------- Runner ----------
FROM node:20-bookworm-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
# Render defaults to port 10000; also supports dynamic PORT injection
ENV PORT=10000
ENV HOSTNAME=0.0.0.0

# Keep curl for the Docker health check
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system --gid 1001 nodejs \
    && useradd --system --uid 1001 --gid nodejs nextjs

# Copy standalone runtime files
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs

EXPOSE 10000
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD curl -fsS http://127.0.0.1:${PORT:-10000}/ || exit 1

CMD ["node", "server.js"]
