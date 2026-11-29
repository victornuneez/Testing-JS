/**
 * Esta prueba de integracion verifica cuando un cliente envia un mensaje a otro cliente conectado, lo reciba correctamente.
 * Comprobamos que toda la comunicacion funcione  
 */

import { server, io } from '../../server/index.js';
import { io as Client } from 'socket.io-client';

let client1;
let client2;

// Antes de correr cualquier test arrancamos el servidor en el puerto 3001.
beforeAll((done) => {
    server.listen(0, '127.0.0.1', done);
});

// Despues de que los test terminen cerramos el servidor.('?' ejecuta solo si existe)
afterAll((done) => {
    client1?.disconnect();
    client2?.disconnect();
    io.close(done);
});


test('Un usuario envia un mensaje y el otro usuario recibe', (done) => {

    // Creamos dos clientes(navegadores)
    client1 = new Client(`http://127.0.0.1:${server.address().port}`);
    client2 = new Client(`http://127.0.0.1:${server.address().port}`);

    client2.on('chat message', (msg) => {
        expect(msg).toEqual({
            text: 'Hola Mundo',
            username: expect.any(String)
        });
        done();
    });

    let connected = 0;
    [client1, client2].forEach(client => {
        client.on('connect', () => {
            if (++connected === 2) client1.emit('chat message', 'Hola Mundo');
        });
    });

});
