import { Router } from 'express';
import * as controller from '../controllers/perguntasController.js';

const router = Router();

router.get('/:quiz_id/perguntas', controller.buscarTodas);
router.get('/:quiz_id/perguntas/:id', controller.buscarPorId);
router.post('/:quiz_id/perguntas', controller.inserir);
router.put('/:quiz_id/perguntas/:id', controller.atualizar);
router.delete('/:quiz_id/perguntas/:id', controller.remover);

export default router;
