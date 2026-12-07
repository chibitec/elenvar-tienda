import { Router } from 'express';
import * as productosController from '../controllers/productosController';
import { requireAdmin } from '../middleware/adminAuth';

const router = Router();

router.get('/', productosController.getAll);
router.get('/:id', productosController.getById);
router.post('/', requireAdmin, productosController.create);
router.put('/:id', requireAdmin, productosController.update);
router.delete('/:id', requireAdmin, productosController.remove);

export default router;
