import express from 'express';
import usuariosRoutes from './routes/usuariosRoutes.js';
import quizzesRoutes from './routes/quizzesRoutes.js';
import perguntasRoutes from './routes/perguntasRoutes.js';
import alternativasRoutes from './routes/alternativasRoutes.js';
import tentativasRoutes from './routes/tentativasRoutes.js';
import respostasRoutes from './routes/respostasRoutes.js';
import { rankingGeral } from './controllers/quizzesController.js';

const app = express();

app.use(express.json());

app.get('/ranking', rankingGeral);

app.get('/', (req, res) => {
    res.send('API quiz funcionando!');
});

app.use('/usuarios', usuariosRoutes);
app.use('/quizzes', quizzesRoutes);
app.use('/quizzes', perguntasRoutes);
app.use('/quizzes', alternativasRoutes);
app.use('/tentativas', tentativasRoutes);
app.use('/respostas', respostasRoutes);

app.use((erro, req, res, next) => {
    const status = erro.status || 500;

    res.status(status).json({
        mensagem: status === 500 ? 'Erro interno do servidor' : erro.message
    });
});

export default app;
