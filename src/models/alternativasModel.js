import { ObjectId } from 'mongodb';
import { obterBanco } from '../config/database.js';

function colecao() {
    return obterBanco().collection('alternativas');
}

export async function inserir(dados) {
    const resultado = await colecao().insertOne(dados);
    return { ...dados, _id: resultado.insertedId };
}

export async function buscarTodas() {
    return colecao().find().toArray();
}

export async function buscarPorId(id) {
    if (!ObjectId.isValid(id)) return null;
    return colecao().findOne({ _id: new ObjectId(id) });
}

export async function atualizar(id, dados) {
    if (!ObjectId.isValid(id)) return false;

    const resultado = await colecao().updateOne(
        { _id: new ObjectId(id) },
        { $set: dados }
    );

    return resultado.matchedCount > 0;
}

export async function remover(id) {
    if (!ObjectId.isValid(id)) return false;

    const resultado = await colecao().deleteOne({
        _id: new ObjectId(id)
    });

    return resultado.deletedCount > 0;
}
