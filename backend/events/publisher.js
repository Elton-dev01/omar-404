const { createClient } = require('redis');
const { serializarEvento } = require('./tenant');

const publisher = createClient({
    url: process.env.REDIS_URL
});

publisher.on('error', (err) =>
    console.error('Erro no Redis publisher:', err)
);

async function conectarPublisher() {
    await publisher.connect();
    console.log('Redis publisher conectado.');
}

async function publicar(evento, adminId, dados) {
    await publisher.publish(evento, serializarEvento(adminId, dados));
    console.log(`Evento publicado: ${evento}`);
}

module.exports = {
    conectarPublisher,
    publicar
};
