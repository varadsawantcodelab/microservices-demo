# Use the lightweight Nginx Alpine image
FROM nginx:alpine

# Optional: Add a custom Nginx config if you want to handle routing, 
# but for this demo, the default is fine.
# Clean out the default Nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy your index.html into the Nginx public folder
COPY index.html /usr/share/nginx/html/index.html

# Expose port 80 (internal to the container)
EXPOSE 80

# Run Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]