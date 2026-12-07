import { ObjectId } from 'mongodb';
import * as model from '../models/alternativasModel.js';
import * as perguntasModel from '../models/perguntasModel.js';

function criarErro(mensagem, status = 400) {
    const erro = new Error(mensagem);
    erro.status = status;
    return erro;
}

function formatar(alternativa) {
    if (!alternativa) return null;
    return {
        id: alternativa._id.toString(),
        pergunta_id: alternativa.pergunta_id,
        texto: alternativa.texto
    };
}

async function verificarPergunta(quizId, perguntaId) {
    if (!ObjectId.isValid(quizId)) {
        throw criarErro('ID de quiz inválido', 400);
    }

    if (!ObjectId.isValid(perguntaId)) {
        throw criarErro('ID de pergunta inválido', 400);
    }

    const pergunta = await perguntasModel.buscarPorId(perguntaId);

    if (!pergunta || pergunta.quiz_id !== quizId) {
        throw criarErro('Pergunta não encontrada', 404);
    }
}

export async function buscarTodas(quizId, perguntaId) {
    await verificarPergunta(quizId, perguntaId);
    const alternativas = await model.buscarTodas();

    return alternativas
        .filter(alternativa => alternativa.pergunta_id === perguntaId)
        .map(formatar);
}

export async function buscarPorId(quizId, perguntaId, id) {
    await verificarPergunta(quizId, perguntaId);

    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de alternativa inválido', 400);
    }

    const alternativa = await model.buscarPorId(id);

    if (!alternativa || alternativa.pergunta_id !== perguntaId) {
        throw criarErro('Alternativa não encontrada', 404);
    }

    return formatar(alternativa);
}

export async function inserir(quizId, perguntaId, dados) {
    await verificarPergunta(quizId, perguntaId);

    const alternativas = await buscarTodas(quizId, perguntaId);
    if (alternativas.length >= 4) {
        throw criarErro('Uma pergunta pode ter no máximo 4 alternativas');
    }

    if (!dados.texto || typeof dados.correta !== 'boolean') {
        throw criarErro('Texto e indicação de alternativa correta são obrigatórios');
    }

    const nova = await model.inserir({
        pergunta_id: perguntaId,
        texto: dados.texto,
        correta: dados.correta
    });

    return formatar(nova);
}

export async function atualizar(quizId, perguntaId, id, dados) {
    await buscarPorId(quizId, perguntaId, id);

    if (!dados.texto || typeof dados.correta !== 'boolean') {
        throw criarErro('Texto e indicação de alternativa correta são obrigatórios');
    }

    await model.atualizar(id, {
        texto: dados.texto,
        correta: dados.correta
    });

    return buscarPorId(quizId, perguntaId, id);
}

export async function remover(quizId, perguntaId, id) {
    await buscarPorId(quizId, perguntaId, id);

    const alternativas = await buscarTodas(quizId, perguntaId);

    if (alternativas.length <= 2) {
        throw criarErro('Uma pergunta deve ter no mínimo 2 alternativas');
    }

    await model.remover(id);

    return { mensagem: 'Alternativa deletada' };
}