FROM node:24.14.0-alpine3.23 AS base

# stage 1: build the stuff
FROM base AS builder

WORKDIR /home/build

COPY package*.json .
COPY tsconfig.json .

RUN npm install

COPY src/ src/

RUN npm run build


# Stage 2: Runner in last stage it deletes all the above stages files and use the latest files copied and consider it is latest
FROM base AS runner

WORKDIR /home/app

COPY --from=builder /home/build/dist dist/
COPY --from=builder /home/build/package*.json .

# it will install only dependencies not the devDependencies it will ommit the dev dependencies
RUN npm install --omit=dev 

# add a use to linix and then run command so that it doesn't run as an admin 
# RUN addgroup --system --gid 1001 nodejs
# RUN adduser --system -uid 1001 nodejs


# Create non-root user (Alpine compatible)
RUN addgroup -g 1001 nodejs \
    && adduser -D -u 1001 -G nodejs nodejs


USER nodejs

EXPOSE 8000
# ENV PORT=8000

CMD [ "npm", "start" ]

# docker run -it -p 3000:3000 -e PORT=3000 ts-app
# we can use -e PORT=3000 -e X=something like this env or we can use existing .env file also to load env file like this "--env-file=./.env"
#  docker run -it -p 3000:3000 --env-file=./.env ts-app > custom env file command