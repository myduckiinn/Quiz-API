import { ObjectId } from 'mongodb';
import * as model from '../models/usuariosModel.js';

function criarErro(mensagem, status = 400) {
    const erro = new Error(mensagem);
    erro.status = status;
    return erro;
}

function formatar(usuario) {
    if (!usuario) return null;
    const { _id, ...dados } = usuario;
    return { id: _id.toString(), ...dados };
}

export async function buscarTodas() {
    return (await model.buscarTodas()).map(formatar);
}

export async function buscarPorId(id) {
    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de usuário inválido', 400);
    }

    const usuario = await model.buscarPorId(id);

    if (!usuario) throw criarErro('Usuário não encontrado', 404);

    return formatar(usuario);
}

export async function inserir(dados) {
    if (!dados.nome) throw criarErro('Nome é obrigatório');
    return formatar(await model.inserir({ nome: dados.nome }));
}

export async function atualizar(id, dados) {
    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de usuário inválido', 400);
    }

    if (!dados.nome) throw criarErro('Nome é obrigatório');

    const atualizado = await model.atualizar(id, { nome: dados.nome });

    if (!atualizado) throw criarErro('Usuário não encontrado', 404);

    return buscarPorId(id);
}

export async function remover(id) {
    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de usuário inválido', 400);
    }

    const removido = await model.remover(id);

    if (!removido) throw criarErro('Usuário não encontrado', 404);

    return { mensagem: 'Usuário deletado' };
}
