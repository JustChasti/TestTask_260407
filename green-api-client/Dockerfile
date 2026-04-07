# Build
FROM hugomods/hugo:exts as builder
WORKDIR /src
COPY . .
ARG HUGO_BASEURL=/
RUN hugo --minify --baseURL ${HUGO_BASEURL}

# Configure nginx
FROM nginx:alpine
COPY --from=builder /src/public /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
