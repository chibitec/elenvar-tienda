import { Router, Request, Response } from 'express';
import * as categoriasController from '../controllers/categoriasController';
import { requireAdmin } from '../middleware/adminAuth';

const router = Router();

router.get('/', categoriasController.getAll);
router.get('/:id', categoriasController.getById);
router.post('/', requireAdmin, categoriasController.create);
router.put('/:id', requireAdmin, categoriasController.update);
router.delete('/:id', requireAdmin, categoriasController.remove);

export default router;
