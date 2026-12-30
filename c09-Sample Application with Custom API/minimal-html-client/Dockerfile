# Use unprivileged Nginx image as the base
FROM nginxinc/nginx-unprivileged:alpine

# Set working directory
WORKDIR /usr/share/nginx/html

# Remove default nginx static files
RUN rm -rf ./*

# Copy app files into the container
COPY index.html manifest.json robots.txt favicon.ico logo192.png logo512.png ./
COPY css ./css
COPY js ./js
COPY vendor ./vendor

# Expose port 8080
EXPOSE 8080

# Start nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
