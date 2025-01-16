# Use Node.js 20 Alpine as the base image
FROM node:20-alpine


# Copy the entire application code
COPY . .
# Install all dependencies (including dev dependencies)
RUN npm install

# Expose the Next.js app on port 80
EXPOSE 80



# Start the Next.js application in production mode on port 80
CMD ["npm", "run", "dev", "--", "-p", "80"]