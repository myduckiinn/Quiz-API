import 'dotenv/config';
import app from './app.js';
import { conectar, desconectar } from './config/database.js';

try {
    await conectar();

    const servidor = app.listen(3000, () => {
        console.log('Servidor rodando na porta 3000');
    });

    async function encerrar() {
        servidor.close();
        await desconectar();
        process.exit(0);
    }

    process.on('SIGINT', encerrar);
    process.on('SIGTERM', encerrar);
} catch (erro) {
    console.error('Erro ao conectar com o MongoDB:', erro.message);
    process.exit(1);
}
