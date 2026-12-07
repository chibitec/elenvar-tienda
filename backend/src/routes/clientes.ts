import { Router } from 'express';
import * as clientesController from '../controllers/clientesController';
import { requireAdmin } from '../middleware/adminAuth';

const router = Router();

router.use(requireAdmin);

router.get('/', clientesController.getAll);
router.get('/:id', clientesController.getById);
router.post('/', clientesController.create);
router.put('/:id', clientesController.update);
router.delete('/:id', clientesController.remove);

export default router;
