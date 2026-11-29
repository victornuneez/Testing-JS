# Testing-JS | Chat en tiempo real y pruebas automatizadas

Proyecto académico de JavaScript que implementa un chat con Socket.IO y utiliza Jest para comprobar su funcionamiento mediante pruebas unitarias y de integración.

## Funcionalidades

- Comunicación en tiempo real entre clientes conectados.
- Identificación mediante nombres de usuario generados por el servidor.
- Historial de mensajes en memoria.
- Validación de mensajes de 1 a 20 caracteres, rechazando textos vacíos o compuestos únicamente por espacios.
- Broadcast a todos los clientes, incluido el emisor.
- Gestión de conexiones y desconexiones.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| Node.js y Express | Servidor HTTP |
| Socket.IO | Comunicación en tiempo real |
| socket.io-client | Clientes de las pruebas de integración |
| Jest | Pruebas automatizadas y cobertura |
| Babel y babel-jest | Transformación de módulos para Jest |
| Morgan | Registro de peticiones HTTP |
| HTML, CSS y JavaScript | Interfaz del chat |

## Arquitectura

```mermaid
flowchart TD
    A[Cliente A] --> S[Servidor Socket.IO]
    B[Cliente B] --> S
    S --> V[Validar mensaje]
    V -->|Valido| H[Historial en memoria]
    H --> R[Broadcast]
    R --> A
    R --> B
    V -->|Invalido| X[Descartar mensaje]
```

## Estructura

```text
Testing-JS/
├── client/index.html
├── server/
│   ├── index.js
│   ├── broadcast.js
│   └── messageValidator.js
├── test/
│   ├── unit/
│   │   ├── broadcast.test.js
│   │   └── messageValidator.test.js
│   └── integration/
│       ├── chat.integration.test.js
│       ├── chat.multiclient.test.js
│       └── chat.disconnect.test.js
├── babel.config.cjs
├── package.json
└── package-lock.json
```

## Instalación y ejecución

Se recomienda Node.js 24.

```bash
git clone https://github.com/victornuneez/Testing-JS.git
cd Testing-JS
npm ci
npm run dev
```

Abrir http://localhost:3000 en dos ventanas del navegador para comprobar el intercambio de mensajes. El puerto puede configurarse mediante la variable PORT.

## Pruebas automatizadas

```bash
npm test
npm run test:coverage
```

El segundo comando genera un informe de cobertura en la carpeta coverage/. Para ejecutar una categoría por separado:

```bash
npm test -- test/unit
npm test -- test/integration
```

| Suite | Tipo | Qué comprueba |
| --- | --- | --- |
| messageValidator.test.js | Unitaria | Mensajes válidos, vacíos, límites de longitud y tipos incorrectos |
| broadcast.test.js | Unitaria | Distribución de mensajes y tolerancia a sockets inválidos |
| chat.integration.test.js | Integración | Intercambio de mensajes entre dos clientes |
| chat.multiclient.test.js | Integración | Recepción de mensajes por varios clientes |
| chat.disconnect.test.js | Integración | Comunicación de los clientes restantes tras una desconexión |

Las pruebas de integración utilizan puertos asignados dinámicamente y cierran las conexiones al finalizar. Los resultados y porcentajes de cobertura deben comprobarse ejecutando Jest; no se documentan valores sin una ejecución actual.

## Alcance

Proyecto de aprendizaje. El historial se conserva en memoria y se pierde al reiniciar el servidor. No incorpora autenticación ni persistencia de mensajes y no está preparado para producción.

## Autor

Victor Nunez
