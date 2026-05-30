#  a partir de esta imagen crea una carpeta de trabajo(workdir)
FROM node:18
# creo una carpeta que se llame sobre la imagen /app
WORKDIR /app

# copia mi package.json en la carpeta /app
COPY package.json .

# ejecuta el siguiente comando, 
RUN npm install

# vas a copiar todo el proyecto que tenga en la carpeta origen(Pero se van a duplicar los archivos y se van a copiar los node modules, para eso se hace el archivo dockerignore)
COPY . .
RUN npm i -g serve

# compila el proyecto y lo guarda en la carpeta /app
RUN npm run build

# 
CMD [ "serve", "-s", "build", "-l", "3000" ]
EXPOSE 3000

