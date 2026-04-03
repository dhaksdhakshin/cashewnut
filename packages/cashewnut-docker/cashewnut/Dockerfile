# Base image for common dependencies
FROM node:24-alpine AS common-deps

WORKDIR /app

# Copy only the necessary files for dependency resolution
COPY ./package.json ./yarn.lock ./.yarnrc.yml ./tsconfig.base.json ./nx.json /app/
COPY ./.yarn/releases /app/.yarn/releases
COPY ./.yarn/patches /app/.yarn/patches

COPY ./packages/cashewnut-emails/package.json /app/packages/cashewnut-emails/
COPY ./packages/cashewnut-server/package.json /app/packages/cashewnut-server/
COPY ./packages/cashewnut-server/patches /app/packages/cashewnut-server/patches
COPY ./packages/cashewnut-ui/package.json /app/packages/cashewnut-ui/
COPY ./packages/cashewnut-shared/package.json /app/packages/cashewnut-shared/
COPY ./packages/cashewnut-front/package.json /app/packages/cashewnut-front/
COPY ./packages/cashewnut-sdk/package.json /app/packages/cashewnut-sdk/

# Install all dependencies
RUN yarn && yarn cache clean && npx nx reset


# Build the back
FROM common-deps AS cashewnut-server-build

# Copy sourcecode after installing dependences to accelerate subsequents builds
COPY ./packages/cashewnut-emails /app/packages/cashewnut-emails
COPY ./packages/cashewnut-shared /app/packages/cashewnut-shared
COPY ./packages/cashewnut-server /app/packages/cashewnut-server

RUN npx nx run cashewnut-server:build

RUN yarn workspaces focus --production cashewnut-emails cashewnut-shared cashewnut-server

# Build the front
FROM common-deps AS cashewnut-front-build

ARG REACT_APP_SERVER_BASE_URL

COPY ./packages/cashewnut-front /app/packages/cashewnut-front
COPY ./packages/cashewnut-ui /app/packages/cashewnut-ui
COPY ./packages/cashewnut-shared /app/packages/cashewnut-shared
COPY ./packages/cashewnut-sdk /app/packages/cashewnut-sdk
RUN npx nx build cashewnut-front


# Final stage: Run the application
FROM node:24-alpine AS cashewnut

# Used to run healthcheck in docker
RUN apk add --no-cache curl jq

RUN npm install -g tsx

RUN apk add --no-cache postgresql-client

COPY ./packages/cashewnut-docker/cashewnut/entrypoint.sh /app/entrypoint.sh
RUN chmod +x /app/entrypoint.sh
WORKDIR /app/packages/cashewnut-server

ARG REACT_APP_SERVER_BASE_URL
ENV REACT_APP_SERVER_BASE_URL=$REACT_APP_SERVER_BASE_URL

ARG APP_VERSION
ENV APP_VERSION=$APP_VERSION

# Copy built applications from previous stages
COPY --chown=1000 --from=cashewnut-server-build /app /app
COPY --chown=1000 --from=cashewnut-server-build /app/packages/cashewnut-server /app/packages/cashewnut-server
COPY --chown=1000 --from=cashewnut-front-build /app/packages/cashewnut-front/build /app/packages/cashewnut-server/dist/front

# Set metadata and labels
LABEL org.opencontainers.image.source=https://github.com/cashewnuthq/cashewnut
LABEL org.opencontainers.image.description="This image provides a consistent and reproducible environment for the backend and frontend, ensuring it deploys faster and runs the same way regardless of the deployment environment."

RUN mkdir -p /app/.local-storage /app/packages/cashewnut-server/.local-storage && \
    chown -R 1000:1000 /app

# Use non root user with uid 1000
USER 1000

CMD ["node", "dist/main"]
ENTRYPOINT ["/app/entrypoint.sh"]
