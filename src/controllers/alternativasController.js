import * as service from '../services/alternativasService.js';

export async function buscarTodas(req, res) {
    res.json(await service.buscarTodas(req.params.quiz_id, req.params.pergunta_id));
}

export async function buscarPorId(req, res) {
    res.json(await service.buscarPorId(
        req.params.quiz_id, req.params.pergunta_id, req.params.id
    ));
}

export async function inserir(req, res) {
    res.status(201).json(await service.inserir(
        req.params.quiz_id, req.params.pergunta_id, req.body
    ));
}

export async function atualizar(req, res) {
    res.json(await service.atualizar(
        req.params.quiz_id, req.params.pergunta_id, req.params.id, req.body
    ));
}

export async function remover(req, res) {
    res.json(await service.remover(
        req.params.quiz_id, req.params.pergunta_id, req.params.id
    ));
}
