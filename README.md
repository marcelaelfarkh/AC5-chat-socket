# AC5 - Chat en tiempo real con Socket.IO

## Descripción
Este proyecto consiste en una aplicación de chat en tiempo real desarrollada con Node.js, Express, Socket.IO y Astro.

La aplicación permite que varios usuarios se conecten al mismo tiempo, entren con un nombre de usuario y envíen mensajes que se muestran en tiempo real al resto de usuarios conectados.

## Principales problemas y soluciones
- Cliente y servidor no conectaban. Solución → Ejecutarlos en terminales distintas.
- Error al usar socket.io-client en Astro. Solución → Cargar el script desde el servidor.
- El botón de entrar no funcionaba. Solución → Ejecutar el código después de cargar Socket.IO.

## Estructura del proyecto
- servidor/: contiene el backend con Node.js, Express y Socket.IO.
- client/: contiene el frontend desarrollado con Astro.

## Cómo ejecutar el servidor
Abrir una terminal dentro de la carpeta servidor y ejecutar:

node servidor.js

## Cómo ejecutar el cliente
Abrir una terminal dentro de la carpeta client y ejecutuar

npm run dev