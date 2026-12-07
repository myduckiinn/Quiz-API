import { ObjectId } from 'mongodb';
import * as model from '../models/perguntasModel.js';
import * as quizzesModel from '../models/quizzesModel.js';

function criarErro(mensagem, status = 400) {
    const erro = new Error(mensagem);
    erro.status = status;
    return erro;
}

function formatar(pergunta) {
    if (!pergunta) return null;
    const { _id, ...dados } = pergunta;
    return { id: _id.toString(), ...dados };
}

async function verificarQuiz(quizId) {
    if (!ObjectId.isValid(quizId)) {
        throw criarErro('ID de quiz inválido', 400);
    }

    if (!await quizzesModel.buscarPorId(quizId)) {
        throw criarErro('Quiz não encontrado', 404);
    }
}

export async function buscarTodas(quizId) {
    await verificarQuiz(quizId);
    const perguntas = await model.buscarTodas();
    return perguntas
        .filter(pergunta => pergunta.quiz_id === quizId)
        .map(formatar);
}

export async function buscarPorId(quizId, id) {
    await verificarQuiz(quizId);

    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de pergunta inválido', 400);
    }

    const pergunta = await model.buscarPorId(id);

    if (!pergunta || pergunta.quiz_id !== quizId) {
        throw criarErro('Pergunta não encontrada', 404);
    }

    return formatar(pergunta);
}

export async function inserir(quizId, dados) {
    await verificarQuiz(quizId);
    if (!dados.texto) throw criarErro('Texto da pergunta é obrigatório');

    return formatar(await model.inserir({
        quiz_id: quizId,
        texto: dados.texto
    }));
}

export async function atualizar(quizId, id, dados) {
    const pergunta = await buscarPorId(quizId, id);
    if (!dados.texto) throw criarErro('Texto da pergunta é obrigatório');

    await model.atualizar(id, { texto: dados.texto });
    return buscarPorId(quizId, pergunta.id);
}

export async function remover(quizId, id) {
    await buscarPorId(quizId, id);
    await model.remover(id);
    return { mensagem: 'Pergunta deletada' };
}
