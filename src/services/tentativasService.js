import { ObjectId } from 'mongodb';
import * as model from '../models/tentativasModel.js';
import * as usuariosModel from '../models/usuariosModel.js';
import * as quizzesModel from '../models/quizzesModel.js';

function criarErro(mensagem, status = 400) {
    const erro = new Error(mensagem);
    erro.status = status;
    return erro;
}

function formatar(tentativa) {
    if (!tentativa) return null;
    const { _id, ...dados } = tentativa;
    return { id: _id.toString(), ...dados };
}

export async function buscarTodas() {
    return (await model.buscarTodas()).map(formatar);
}

export async function buscarPorId(id) {
    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de tentativa inválido', 400);
    }

    const tentativa = await model.buscarPorId(id);
    if (!tentativa) throw criarErro('Tentativa não encontrada', 404);
    return formatar(tentativa);
}

export async function inserir(dados) {
    const usuarioId = dados.usuario_id;
    const quizId = dados.quiz_id;

    if (!usuarioId || !quizId) throw criarErro('Usuário e quiz são obrigatórios');

    if (!await usuariosModel.buscarPorId(usuarioId) ||
        !await quizzesModel.buscarPorId(quizId)) {
        throw criarErro('Usuário ou quiz não encontrado');
    }

    const tentativas = await model.buscarTodas();
    const tentativasDoUsuario = tentativas.filter(tentativa =>
        tentativa.usuario_id === usuarioId && tentativa.quiz_id === quizId
    );

    if (tentativasDoUsuario.length >= 3) {
        throw criarErro('Limite de tentativas atingido');
    }

    return formatar(await model.inserir({
        usuario_id: usuarioId,
        quiz_id: quizId,
        pontuacao: 0
    }));
}
