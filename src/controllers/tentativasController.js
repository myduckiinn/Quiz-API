import * as service from '../services/tentativasService.js';

export async function buscarTodas(req, res) {
    res.json(await service.buscarTodas());
}

export async function buscarPorId(req, res) {
    res.json(await service.buscarPorId(req.params.id));
}

export async function inserir(req, res) {
    res.status(201).json(await service.inserir(req.body));
}
