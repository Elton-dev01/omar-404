// Tenant routing is derived from verified server-side identity, never client input.
function normalizarId(id) {
    if (typeof id !== 'number' && typeof id !== 'string') throw new Error('ID inválido');
    if (typeof id === 'string' && !/^[1-9]\d*$/.test(id)) throw new Error('ID inválido');
    const n = Number(id);
    if (!Number.isSafeInteger(n) || n <= 0) throw new Error('ID inválido');
    return n;
}

const salaAdmin = id => 'admin:' + normalizarId(id);
const salaUsuario = id => 'usuario:' + normalizarId(id);

function serializarEvento(adminId, dados) {
    return JSON.stringify({ adminId: normalizarId(adminId), dados });
}

function encaminharEvento(io, evento, mensagem) {
    try {
        const envelope = JSON.parse(mensagem);
        if (!envelope || !envelope.dados || typeof envelope.dados !== 'object' || Array.isArray(envelope.dados)) return false;
        io.to(salaAdmin(envelope.adminId)).emit(evento, envelope.dados);
        return true;
    } catch {
        return false;
    }
}

function criarMiddlewareSocket({ verificarToken, buscarUsuario }) {
    return async (socket, next) => {
        try {
            const token = socket.handshake.auth?.token;
            if (typeof token !== 'string' || !token) throw new Error('Token ausente');
            const decoded = verificarToken(token);
            if (!Number.isFinite(decoded.exp) || decoded.exp * 1000 <= Date.now()) throw new Error('Token expirado');
            const usuario = await buscarUsuario(normalizarId(decoded.id));
            if (!usuario || !['admin', 'operador'].includes(usuario.perfil) || usuario.perfil !== decoded.perfil) {
                throw new Error('Usuário inválido');
            }
            const adminId = usuario.perfil === 'admin' ? usuario.id : usuario.admin_id;
            socket.data.expiraEm = decoded.exp * 1000;
            await socket.join(salaAdmin(adminId));
            await socket.join(salaUsuario(usuario.id));
            next();
        } catch {
            next(new Error('Não autorizado'));
        }
    };
}

module.exports = { salaAdmin, salaUsuario, serializarEvento, encaminharEvento, criarMiddlewareSocket };
