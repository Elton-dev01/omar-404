const { createClient } = require('redis');
const { encaminharEvento } = require('./tenant');

const subscriber = createClient({ url: process.env.REDIS_URL });

subscriber.on('error', err => console.error('Erro no Redis subscriber:', err));

async function conectarSubscriber(io) {
    await subscriber.connect();
    console.log('Redis subscriber conectado.');

    const eventos = [
        'contrato:criado',
        'contrato:atualizado',
        'contrato:cancelado',
        'contrato:removido',
        'sepultamento:confirmado',
        'cliente:cadastrado',
        'cliente:atualizado',
        'cliente:removido',
        'falecido:cadastrado',
        'falecido:removido',
        'falecido:atualizado',
        'operador:cadastrado',
        'operador:removido',
        'usuario:logado'
    ];

    for (const evento of eventos) {
        await subscriber.subscribe(evento, (mensagem) => {
            if (!encaminharEvento(io, evento, mensagem)) {
                console.warn('Evento descartado: envelope inválido');
            }
        });
    }
}

module.exports = { conectarSubscriber };