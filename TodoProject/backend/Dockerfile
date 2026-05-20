FROM alpine:3.18
WORKDIR /app
RUN apk add --no-cache openjdk17-jre git curl bash
COPY . .
RUN git init && git config user.email "container@local" && git config user.name "Container User" && git add -A && git commit -m "Initial commit from Dockerfile"
EXPOSE 8080
CMD ["java", "-jar", "target/*.jar"]
