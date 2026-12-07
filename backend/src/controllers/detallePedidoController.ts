import { Request, Response } from 'express';
import pool from '../config/db';

// Obtiene todos los detalle de un pedido dado su id
export const getAllByPedido = async (req: Request, res: Response) => {
  const { pedidoId } = req.params;
  if (!/^\d+$/.test(pedidoId) || Number(pedidoId) <= 0) {
    return res.status(400).json({ error: 'pedidoId debe ser un entero positivo' });
  }
  try {
    const pedido = await pool.query('SELECT id FROM pedidos WHERE id = $1', [pedidoId]);
    if (pedido.rowCount === 0) return res.status(404).json({ error: 'Pedido no encontrado' });
    const result = await pool.query(
      `SELECT dp.id, dp.cantidad, dp.precio_unitario, p.id AS producto_id, p.nombre AS producto_nombre, p.imagen_url
       FROM detalle_pedido dp
       JOIN productos p ON dp.producto_id = p.id
       WHERE dp.pedido_id = $1`,
      [pedidoId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching detalle del pedido' });
  }
};
