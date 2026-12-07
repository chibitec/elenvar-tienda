import { Router } from 'express';
import * as pedidosController from '../controllers/pedidosController';
import { requireAdmin } from '../middleware/adminAuth';

const router = Router();

router.post('/checkout', pedidosController.checkout);
router.get('/', requireAdmin, pedidosController.getAll);
router.get('/:id', requireAdmin, pedidosController.getById);
router.post('/', requireAdmin, pedidosController.create);
router.put('/:id/estado', requireAdmin, pedidosController.updateEstado);
router.delete('/:id', requireAdmin, pedidosController.remove);

export default router;
