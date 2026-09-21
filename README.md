# Testting-JS

Proyecto de aprendizaje sobre un chat en tiempo real con Socket.IO y pruebas automatizadas en JavaScript. El servidor separa el broadcast y la validación de mensajes, y el repositorio incluye pruebas unitarias y de integración.

## Funcionalidades confirmadas

- Comunicación de mensajes mediante Socket.IO.
- Broadcast a clientes conectados.
- Validación de mensajes.
- Manejo de desconexiones y escenarios con varios clientes en las pruebas.
- Pruebas unitarias en `test/unit` y de integración en `test/integration`.

## Tecnologías

Node.js, Express, Socket.IO, `socket.io-client`, Jest, Babel y Morgan.

## Estructura

```text
server/                 Servidor, broadcast y validación
client/                 HTML del cliente
test/unit/              Pruebas unitarias
test/integration/       Pruebas de integración
babel.config.js         Configuración de Babel
```

## Instalación y ejecución

```bash
git clone https://github.com/victornuneez/Testting-JS.git
cd Testting-JS
npm install
npm run dev
```

El servidor se inicia con `node --watch ./server/index.js`. El puerto exacto debe confirmarse en `server/index.js`.

## Pruebas

El repositorio contiene tests, pero el script actual es:

```json
"test": "echo \"Error: no test specified\" && exit 1"
```

Por ello, `npm test` falla y no ejecuta Jest. Puede probarse `npx jest`, aunque la configuración del proyecto debe validarse antes de considerarlo un flujo de CI.

## Limitaciones

Es un ejercicio de práctica de WebSockets y testing, no un servicio listo para producción.

## Autor

Victor Nunez
