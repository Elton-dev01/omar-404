const test = require('node:test');
const assert = require('node:assert/strict');
const { serializarEvento, encaminharEvento, criarMiddlewareSocket } = require('../events/tenant');

test('encaminha apenas à sala do tenant, preservando o payload', () => {
    const recebidos = [];
    const io = { to: sala => ({ emit: (evento, dados) => recebidos.push({ sala, evento, dados }) }) };
    assert.equal(encaminharEvento(io, 'cliente:cadastrado', serializarEvento(1, { id: 42 })), true);
    assert.deepEqual(recebidos, [{ sala: 'admin:1', evento: 'cliente:cadastrado', dados: { id: 42 } }]);
    assert.equal(encaminharEvento(io, 'cliente:cadastrado', '{"dados":{"id":42}}'), false);
    assert.equal(encaminharEvento(io, 'cliente:cadastrado', 'invalid'), false);
    assert.equal(recebidos.length, 1);
    assert.throws(() => serializarEvento('admin:2', { id: 42 }));
});

function socket(token) {
    const salas = [];
    return { handshake: { auth: { token, adminId: 999 } }, data: {}, join: async sala => salas.push(sala), salas };
}
function autenticar(middleware, conexao) {
    return new Promise(resolve => middleware(conexao, resolve));
}
const exp = () => Math.floor(Date.now() / 1000) + 60;

test('admin e operador do mesmo tenant entram na mesma sala; outro admin não', async () => {
    const users = { 1: { id: 1, perfil: 'admin' }, 2: { id: 2, perfil: 'operador', admin_id: 1 }, 3: { id: 3, perfil: 'admin' } };
    const middleware = criarMiddlewareSocket({
        verificarToken: token => ({ id: Number(token), perfil: users[token].perfil, exp: exp() }),
        buscarUsuario: async id => users[id]
    });
    for (const [id, expected] of [[1, 'admin:1'], [2, 'admin:1'], [3, 'admin:3']]) {
        const s = socket(String(id));
        assert.equal(await autenticar(middleware, s), undefined);
        assert.deepEqual(s.salas, [expected, 'usuario:' + id]);
    }
});

test('recusa token ausente, inválido, expirado, usuário removido e operador sem vínculo', async () => {
    const middleware = criarMiddlewareSocket({
        verificarToken: token => {
            if (token === 'invalid') throw new Error('assinatura inválida');
            return { id: 2, perfil: 'operador', exp: token === 'expired' ? 1 : exp() };
        },
        buscarUsuario: async () => ({ id: 2, perfil: 'operador', admin_id: null })
    });
    for (const token of [undefined, 'invalid', 'expired', 'unlinked']) {
        const s = socket(token);
        assert.equal((await autenticar(middleware, s)).message, 'Não autorizado');
        assert.equal(s.salas.length, 0);
    }
    const removed = criarMiddlewareSocket({ verificarToken: () => ({ id: 2, perfil: 'operador', exp: exp() }), buscarUsuario: async () => null });
    assert.equal((await autenticar(removed, socket('valid'))).message, 'Não autorizado');
});
