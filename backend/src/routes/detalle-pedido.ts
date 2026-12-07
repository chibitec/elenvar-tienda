import { Router } from 'express';
import * as detallePedidoController from '../controllers/detallePedidoController';
import { requireAdmin } from '../middleware/adminAuth';

const router = Router();

router.get('/:pedidoId', requireAdmin, detallePedidoController.getAllByPedido);

export default router;
