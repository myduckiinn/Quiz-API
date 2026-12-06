import { Router } from 'express';
import * as controller from '../controllers/tentativasController.js';

const router = Router();

router.get('/', controller.buscarTodas);
router.get('/:id', controller.buscarPorId);
router.post('/', controller.inserir);

export default router;
