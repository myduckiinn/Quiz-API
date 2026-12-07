import { ObjectId } from 'mongodb';
import * as model from '../models/respostasModel.js';
import * as alternativasModel from '../models/alternativasModel.js';
import * as tentativasModel from '../models/tentativasModel.js';
import * as perguntasModel from '../models/perguntasModel.js';

function criarErro(mensagem, status = 400) {
    const erro = new Error(mensagem);
    erro.status = status;
    return erro;
}

function formatar(resposta) {
    if (!resposta) return null;
    const { _id, ...dados } = resposta;
    return { id: _id.toString(), ...dados };
}

export async function buscarTodas() {
    return (await model.buscarTodas()).map(formatar);
}

export async function buscarPorId(id) {
    if (!ObjectId.isValid(id)) {
        throw criarErro('ID de resposta inválido', 400);
    }

    const resposta = await model.buscarPorId(id);
    if (!resposta) throw criarErro('Resposta não encontrada', 404);
    return formatar(resposta);
}

export async function inserir(dados) {
    const { alternativa_id, tentativa_id, pergunta_id } = dados;

    if (!alternativa_id || !tentativa_id || !pergunta_id) {
        throw criarErro('Alternativa, tentativa e pergunta são obrigatórias');
    }

    if (!ObjectId.isValid(tentativa_id)) {
        throw criarErro('ID de tentativa inválido', 400);
    }

    if (!ObjectId.isValid(pergunta_id)) {
        throw criarErro('ID de pergunta inválido', 400);
    }

    if (!ObjectId.isValid(alternativa_id)) {
        throw criarErro('ID de alternativa inválido', 400);
    }

    const alternativa = await alternativasModel.buscarPorId(alternativa_id);
    const tentativa = await tentativasModel.buscarPorId(tentativa_id);
    const pergunta = await perguntasModel.buscarPorId(pergunta_id);

    if (!alternativa || !tentativa) {
        throw criarErro('Alternativa ou tentativa não encontrada');
    }

    if (!pergunta) throw criarErro('Pergunta não encontrada');

    if (tentativa.quiz_id !== pergunta.quiz_id) {
        throw criarErro('A pergunta não pertence ao quiz da tentativa');
    }

    if (alternativa.pergunta_id !== pergunta_id) {
        throw criarErro('A alternativa não pertence à pergunta');
    }

    const respostas = await model.buscarTodas();
    const respostaExistente = respostas.find(resposta =>
        resposta.tentativa_id === tentativa_id &&
        resposta.pergunta_id === pergunta_id
    );

    if (respostaExistente) {
        throw criarErro('Essa pergunta já foi respondida nessa tentativa');
    }

    const novaResposta = await model.inserir({
        tentativa_id,
        pergunta_id,
        alternativa_id
    });

    if (alternativa.correta) {
        await tentativasModel.atualizar(tentativa_id, {
            pontuacao: tentativa.pontuacao + 1
        });
    }

    return formatar(novaResposta);
}
