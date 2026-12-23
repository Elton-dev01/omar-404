const Servico = require('../models/Servico');
const Falecido = require('../models/Falecido');
const Cliente = require('../models/Cliente');   
const { publicar } = require('../events/publisher');
const getAdminId = require('../utils/getAdminId');
const cache = require('../utils/cache');

const CACHE_TTL = 60;
const STATUS_VALIDOS = ['pendente', 'em_andamento', 'concluido', 'cancelado'];

async function publicarEventoStatus(servico, adminId) {
    const evento = servico.status === 'concluido' ? 'sepultamento:confirmado' :
        servico.status === 'cancelado' ? 'contrato:cancelado' : null;
    if (!evento) return;
    await publicar(evento, adminId, {
        id: servico.id, tipo: servico.tipo, status: servico.status,
        data_velorio: servico.data_velorio, data_sepultamento: servico.data_sepultamento,
        falecido_id: servico.falecido_id, cliente_id: servico.cliente_id,
        admin_id: servico.admin_id
    });
}

const servicoController = {
    async getAll(req, res) {
        try {
            const admin_id = await getAdminId(req.usuario);
            const cacheKey = `servicos:admin:${admin_id}`;

            const cached = await cache.get(cacheKey);
            if (cached) return res.json(cached);
            
            const servicos = await Servico.listarTodos(admin_id);
            await cache.set(cacheKey, servicos, CACHE_TTL);
            return res.json(servicos);
        } catch (err) {
            return res.status(500).json({
                erro: err.message
            });
        }
    },

    async getById(req, res) {
        try {
            const admin_id = await getAdminId(req.usuario);
            const servico = await Servico.buscarPorId(req.params.id, admin_id);
            if (!servico) {
                return res.status(404).json({
                    erro: 'Serviço não encontrado.'
                });
            }
            return res.json(servico);
        } catch (err) {
            return res.status(500).json({
                erro: err.message
            });
        }
    },

    async create(req, res) {
        try {
            const admin_id = await getAdminId(req.usuario);
            
            const totalClientes = await Cliente.contarCliente(admin_id);
            if (totalClientes === 0) {
                return res.status(422).json({
                    erro: 'Trágico! Você não tem clientes cadastrados. Registre um cliente para prosseguir essa operação.'
                });
            } 
            
            const totalFalecidos = await Falecido.contarFalecido(admin_id);
            if (totalFalecidos === 0) {
                return res.status(422).json({
                    erro: 'Trágico! Você não tem falecidos cadastrados. Registre um falecido para prosseguir essa operação.'
                });
            }          

            const [cliente, falecido] = await Promise.all([
                Cliente.buscarPorId(req.body.cliente_id, admin_id),
                Falecido.buscarPorId(req.body.falecido_id, admin_id)
            ]);

            if (!cliente || !falecido) {
                return res.status(400).json({
                    erro: 'Cliente ou falecido não encontrado para este administrador.'
                });
            }
            
            const servico = await Servico.criar({ ...req.body, admin_id });
            
            await cache.deletar(`servicos:admin:${admin_id}`);
            await publicar('contrato:criado', admin_id, {
                id: servico.id,
                tipo: servico.tipo,
                descricao: servico.descricao,
                data_velorio: servico.data_velorio,
                data_sepultamento: servico.data_sepultamento,
                valor: servico.valor,
                falecido_id: servico.falecido_id,
                cliente_id: servico.cliente_id,
                criado_em: servico.criado_em,
                admin_id: servico.admin_id
            });

            return res.status(201).json(servico);
        } catch (err) {
            return res.status(400).json({
                erro: err.message
            });
        }
    },

    async update(req, res) {
        try {
            const admin_id = await getAdminId(req.usuario);
            const servico = await Servico.buscarPorId(req.params.id, admin_id);
            if (!servico) {
                return res.status(404).json({
                    erro: 'Serviço não encontrado.'
                });
            }

            if (req.body.cliente_id !== undefined && req.body.cliente_id !== null) {
                const cliente = await Cliente.buscarPorId(req.body.cliente_id, admin_id);
                if (!cliente) {
                    return res.status(400).json({
                        erro: 'Cliente não encontrado para este administrador.'
                    });
                }
            }

            if (req.body.falecido_id !== undefined && req.body.falecido_id !== null) {
                const falecido = await Falecido.buscarPorId(req.body.falecido_id, admin_id);
                if (!falecido) {
                    return res.status(400).json({
                        erro: 'Falecido não encontrado para este administrador.'
                    });
                }
            }
            
            if (req.body.status !== undefined && !STATUS_VALIDOS.includes(req.body.status)) {
                return res.status(400).json({ erro: `Status inválido. Use: ${STATUS_VALIDOS.join(', ')}` });
            }
            const atualizado = await Servico.atualizar(req.params.id, req.body, admin_id);
            if (!atualizado) return res.status(404).json({ erro: 'Serviço não encontrado.' });
            await cache.deletar(`servicos:admin:${admin_id}`);
            await publicar('contrato:atualizado', admin_id, {
            id: atualizado.id,
            tipo: atualizado.tipo,  // ← era yipo
            valor: atualizado.valor,
            status: atualizado.status,
            admin_id: atualizado.admin_id
        });
            
            if (req.body.status !== undefined) await publicarEventoStatus(atualizado, admin_id);
            return res.json(atualizado);
        } catch (err) {
            return res.status(500).json({
                erro: err.message
            });
        }
    },

    async updateStatus(req, res) {
        try {
            const admin_id = await getAdminId(req.usuario);
            const { status } = req.body;
            const servico = await Servico.atualizarStatus(req.params.id, status, admin_id);
            
            if (!servico) {
                return res.status(404).json({
                    erro: 'Serviço não encontrado'
                });
            }

            await cache.deletar(`servicos:admin:${admin_id}`);

            await publicarEventoStatus(servico, admin_id);

            return res.json(servico);
        } catch (err) {
            return res.status(400).json({
                erro: err.message
            });
        }
    },

    async delete(req, res) {
    try {
        const admin_id = await getAdminId(req.usuario);
        const servico = await Servico.buscarPorId(req.params.id, admin_id);
        if (!servico) {
            return res.status(404).json({
                erro: 'Serviço não encontrado.'
            });
        }     
        await Servico.deletar(req.params.id, admin_id);
        await cache.deletar(`servicos:admin:${admin_id}`);
        await publicar('contrato:removido', admin_id, { id: req.params.id });
        return res.json({
            mensagem: 'Serviço removido com sucesso.'
        });
    } catch (err) {
        return res.status(500).json({
            erro: err.message
        });
    }
}
};

module.exports = servicoController;