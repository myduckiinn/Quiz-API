import * as service from '../services/quizzesService.js';

export async function buscarTodas(req, res) {
    res.json(await service.buscarTodas());
}

export async function buscarPorId(req, res) {
    res.json(await service.buscarPorId(req.params.id));
}

export async function inserir(req, res) {
    res.status(201).json(await service.inserir(req.body));
}

export async function atualizar(req, res) {
    res.json(await service.atualizar(req.params.id, req.body));
}

export async function remover(req, res) {
    res.json(await service.remover(req.params.id));
}

export async function rankingGeral(req, res) {
    res.json(await service.ranking());
}

export async function rankingPorQuiz(req, res) {
    res.json(await service.ranking(req.params.quiz_id));
}
