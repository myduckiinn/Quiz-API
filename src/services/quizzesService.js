import { ObjectId } from 'mongodb';
import * as model from '../models/quizzesModel.js';
import * as usuariosModel from '../models/usuariosModel.js';
import * as tentativasModel from '../models/tentativasModel.js';

function criarErro(mensagem, status = 400) {
    const erro = new Error(mensagem);
    erro.status = status;
    return erro;
}

function formatar(quiz) {
    if (!quiz) return null;
    const { _id, ...dados } = quiz;
    return { id: _id.toString(), ...dados };
}

export async function buscarTodas() {
    return (await model.buscarTodas()).map(formatar);
}

export async function buscarPorId(id) {
    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de quiz inválido', 400);
    }

    const quiz = await model.buscarPorId(id);
    if (!quiz) throw criarErro('Quiz não encontrado', 404);
    return formatar(quiz);
}

export async function inserir(dados) {
    if (!dados.titulo) throw criarErro('Título é obrigatório');
    return formatar(await model.inserir({ titulo: dados.titulo }));
}

export async function atualizar(id, dados) {
    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de quiz inválido', 400);
    }

    if (!dados.titulo) throw criarErro('Título é obrigatório');

    const atualizado = await model.atualizar(id, { titulo: dados.titulo });

    if (!atualizado) throw criarErro('Quiz não encontrado', 404);

    return buscarPorId(id);
}

export async function remover(id) {
    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de quiz inválido', 400);
    }

    const removido = await model.remover(id);

    if (!removido) throw criarErro('Quiz não encontrado', 404);

    return { mensagem: 'Quiz deletado' };
}


export async function ranking(quizId = null) {
    if (quizId !== null) {
        if (!ObjectId.isValid(quizId)) {
            throw criarErro('ID de quiz inválido', 400);
        }

        await buscarPorId(quizId);
    }

    const usuarios = await usuariosModel.buscarTodas();
    const tentativas = await tentativasModel.buscarTodas();

    const resultado = usuarios.map(usuario => {
        const idUsuario = usuario._id.toString();

        const tentativasDoUsuario = tentativas.filter(tentativa =>
            tentativa.usuario_id === idUsuario &&
            (quizId === null || tentativa.quiz_id === quizId)
        );

        const pontuacao = tentativasDoUsuario.reduce(
            (total, tentativa) => total + tentativa.pontuacao,
            0
        );

        return {
            usuario_id: idUsuario,
            nome: usuario.nome,
            pontuacao
        };
    });

    resultado.sort((a, b) => b.pontuacao - a.pontuacao);
    return resultado;
}
