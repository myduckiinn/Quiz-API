import { Router } from 'express';
import * as controller from '../controllers/usuariosController.js';

const router = Router();

router.get('/', controller.buscarTodas);
router.get('/:id', controller.buscarPorId);
router.post('/', controller.inserir);
router.put('/:id', controller.atualizar);
router.delete('/:id', controller.remover);

export default router;
