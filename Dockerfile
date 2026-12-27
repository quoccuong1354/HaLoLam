FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --chown=node:node index.html server.cjs owner.cjs progress.cjs start.cjs login.html ./
COPY --chown=node:node assets/ ./assets/
COPY --chown=node:node js/ ./js/
CMD ["node", "start.cjs"]
