# optimized 
# Base image
FROM node:20.20.0-alpine3.23

WORKDIR /home/app/

# copying the source code to docker image
COPY package*.json .
RUN npm install

# copying the source code to docker image
COPY index.js index.js

# EXPOSE 8080 9000 9090
EXPOSE 8080-8089

CMD ["npm", "start"]

# IMP COMMANDS
# docker build -t my-app .  command to create docker image through Dockerfile
# docker run -it -p 3000:8080 -p 3001:9000 my-app 
# we can either do like this -p 3000:8080 or we can give it in docker file as well
# like this EXPOSE 8080 , it will expose the port and we can se it with docker inspect my-app in exposed port and run docker run -it -P my-app it will provide any random port itself we can see it in docker desktop, we can expose multiple like this EXPOSE 8080 8000 9000, it will also assign rendom ports
# even we can give the range of ports to expose like this EXPORT 8000-8009, it will assign again muliple random ports to them
# --rm flag to remove the container automatically if we close it
# -itd is used for interactive + detached mode