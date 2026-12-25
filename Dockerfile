FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --chown=node:node index.html server.cjs ./
COPY --chown=node:node assets/ ./assets/
COPY --chown=node:node js/ ./js/
USER node
CMD ["node", "server.cjs"]
