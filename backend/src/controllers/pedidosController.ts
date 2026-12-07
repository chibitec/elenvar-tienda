import { Request, Response } from 'express';
import pool from '../config/db';
import { createCheckout, createPedido } from '../models/pedidosModel';

const detalleValido = (detalle: any): boolean =>
  Array.isArray(detalle) && detalle.length > 0 && detalle.every((item: any) =>
    Number.isInteger(item.producto_id) && item.producto_id > 0 &&
    Number.isInteger(item.cantidad) && item.cantidad > 0
  );

const enviarErrorPedido = (res: Response, error: any) => {
  if (error.name === 'ClienteNoExisteError' || error.name === 'ProductoNoExisteError') {
    return res.status(400).json({ error: error.message });
  }
  console.error(error);
  return res.status(500).json({ error: 'Error creando el pedido' });
};

export const getAll = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT p.id, p.fecha, p.estado, p.total, c.id AS cliente_id, c.nombre AS cliente_nombre, c.email AS cliente_email
       FROM pedidos p JOIN clientes c ON p.cliente_id = c.id ORDER BY p.id`
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error consultando pedidos' });
  }
};

export const getById = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT p.id, p.fecha, p.estado, p.total, c.id AS cliente_id, c.nombre AS cliente_nombre, c.email AS cliente_email
       FROM pedidos p JOIN clientes c ON p.cliente_id = c.id WHERE p.id = $1`,
      [req.params.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Pedido no encontrado' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error consultando el pedido' });
  }
};

export const create = async (req: Request, res: Response) => {
  const { cliente_id, detalle } = req.body;
  if (!Number.isInteger(cliente_id) || cliente_id <= 0) {
    return res.status(400).json({ error: 'cliente_id debe ser un entero positivo' });
  }
  if (!detalleValido(detalle)) {
    return res.status(400).json({ error: 'detalle debe contener productos y cantidades válidas' });
  }

  try {
    res.status(201).json(await createPedido(cliente_id, detalle));
  } catch (error: any) {
    return enviarErrorPedido(res, error);
  }
};

/** Checkout público: crea/reutiliza el cliente y registra el pedido atómicamente. */
export const checkout = async (req: Request, res: Response) => {
  const { cliente, detalle } = req.body;
  if (!cliente || typeof cliente !== 'object' ||
      typeof cliente.nombre !== 'string' || !cliente.nombre.trim() ||
      typeof cliente.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cliente.email.trim()) ||
      typeof cliente.telefono !== 'string' || !cliente.telefono.trim() ||
      typeof cliente.direccion !== 'string' || !cliente.direccion.trim()) {
    return res.status(400).json({ error: 'Completa nombre, email, teléfono y dirección con datos válidos' });
  }
  if (!detalleValido(detalle)) {
    return res.status(400).json({ error: 'El pedido debe incluir productos y cantidades válidas' });
  }

  try {
    const normalizedCliente = {
      nombre: cliente.nombre.trim(),
      email: cliente.email.trim().toLowerCase(),
      telefono: cliente.telefono.trim(),
      direccion: cliente.direccion.trim(),
    };
    res.status(201).json(await createCheckout(normalizedCliente, detalle));
  } catch (error: any) {
    return enviarErrorPedido(res, error);
  }
};

export const updateEstado = async (req: Request, res: Response) => {
  const { estado } = req.body;
  if (!['pendiente', 'enviado', 'entregado'].includes(estado)) {
    return res.status(400).json({ error: 'estado debe ser pendiente, enviado o entregado' });
  }
  try {
    const result = await pool.query('UPDATE pedidos SET estado = $1 WHERE id = $2 RETURNING *', [estado, req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Pedido no encontrado' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error actualizando el pedido' });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('DELETE FROM pedidos WHERE id = $1', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Pedido no encontrado' });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error eliminando el pedido' });
  }
};
