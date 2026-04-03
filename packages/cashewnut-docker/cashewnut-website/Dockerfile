FROM node:24-alpine AS cashewnut-website-build


WORKDIR /app

COPY ./package.json .
COPY ./yarn.lock .
COPY ./.yarnrc.yml .
COPY ./.yarn/releases /app/.yarn/releases
COPY ./.yarn/patches /app/.yarn/patches
COPY ./packages/cashewnut-oxlint-rules /app/packages/cashewnut-oxlint-rules
COPY ./packages/cashewnut-ui/package.json /app/packages/cashewnut-ui/
COPY ./packages/cashewnut-shared/package.json /app/packages/cashewnut-shared/
COPY ./packages/cashewnut-website/package.json /app/packages/cashewnut-website/package.json

RUN yarn

ENV KEYSTATIC_GITHUB_CLIENT_ID="<fake build value>"
ENV KEYSTATIC_GITHUB_CLIENT_SECRET="<fake build value>"
ENV KEYSTATIC_SECRET="<fake build value>"
ENV NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG="<fake build value>"

COPY ./packages/cashewnut-ui /app/packages/cashewnut-ui
COPY ./packages/cashewnut-website /app/packages/cashewnut-website
RUN npx nx build cashewnut-website

FROM node:24-alpine AS cashewnut-website

WORKDIR /app/packages/cashewnut-website

COPY --from=cashewnut-website-build /app /app

WORKDIR /app/packages/cashewnut-website

LABEL org.opencontainers.image.source=https://github.com/cashewnuthq/cashewnut
LABEL org.opencontainers.image.description="This image provides a consistent and reproducible environment for the website."

RUN chown -R 1000 /app

# Use non root user with uid 1000
USER 1000

CMD ["/bin/sh", "-c", "npx nx start"]
