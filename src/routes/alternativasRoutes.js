import { Router } from 'express';
import * as controller from '../controllers/alternativasController.js';

const router = Router();

router.get('/:quiz_id/perguntas/:pergunta_id/alternativas', controller.buscarTodas);
router.get('/:quiz_id/perguntas/:pergunta_id/alternativas/:id', controller.buscarPorId);
router.post('/:quiz_id/perguntas/:pergunta_id/alternativas', controller.inserir);
router.put('/:quiz_id/perguntas/:pergunta_id/alternativas/:id', controller.atualizar);
router.delete('/:quiz_id/perguntas/:pergunta_id/alternativas/:id', controller.remover);

export default router;
