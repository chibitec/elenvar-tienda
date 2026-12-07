import { Request, Response } from 'express';
import pool from '../config/db';

export const getAll = async (req: Request, res: Response) => {
  try {
    const filtros: string[] = [];
    const valores: unknown[] = [];
    const termino = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const categoriaId = req.query.categoria_id;
    if (termino) {
      valores.push(`%${termino}%`);
      filtros.push(`(p.nombre ILIKE $${valores.length} OR COALESCE(p.descripcion, '') ILIKE $${valores.length})`);
    }
    if (categoriaId !== undefined) {
      const id = Number(categoriaId);
      if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'categoria_id debe ser un entero positivo' });
      valores.push(id);
      filtros.push(`p.categoria_id = $${valores.length}`);
    }
    const where = filtros.length ? `WHERE ${filtros.join(' AND ')}` : '';
    const result = await pool.query(
      `SELECT p.*, c.nombre AS categoria_nombre FROM productos p
       JOIN categorias c ON p.categoria_id = c.id ${where} ORDER BY p.id`, valores
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching productos' });
  }
};

export const getById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `SELECT p.*, c.nombre AS categoria_nombre FROM productos p
       JOIN categorias c ON p.categoria_id = c.id
       WHERE p.id = $1`,
      [id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Producto not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching producto' });
  }
};

export const create = async (req: Request, res: Response) => {
  const { nombre, descripcion, precio, imagen_url, categoria_id, talla, color } = req.body;
  if (typeof nombre !== 'string' || !nombre.trim() || !Number.isFinite(Number(precio)) || Number(precio) <= 0 ||
      !Number.isInteger(categoria_id) || categoria_id <= 0) {
    return res.status(400).json({ error: 'nombre, precio positivo y categoria_id entero positivo son obligatorios' });
  }
  try {
    const result = await pool.query(
      `INSERT INTO productos (nombre, descripcion, precio, imagen_url, categoria_id, talla, color)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [nombre, descripcion, precio, imagen_url, categoria_id, talla, color]
    );
    res.status(201).json(result.rows[0]);
  } catch (err: any) {
    console.error(err);
    if (err.code === '23503') {
      // foreign key violation (categoria)
      res.status(400).json({ error: 'Invalid categoria_id' });
    } else {
      res.status(500).json({ error: 'Error creating producto' });
    }
  }
};

export const update = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { nombre, descripcion, precio, imagen_url, categoria_id, talla, color } = req.body;
  if (typeof nombre !== 'string' || !nombre.trim() || !Number.isFinite(Number(precio)) || Number(precio) <= 0 ||
      !Number.isInteger(categoria_id) || categoria_id <= 0) {
    return res.status(400).json({ error: 'nombre, precio positivo y categoria_id entero positivo son obligatorios' });
  }
  try {
    const result = await pool.query(
      `UPDATE productos SET nombre=$1, descripcion=$2, precio=$3, imagen_url=$4, categoria_id=$5, talla=$6, color=$7
       WHERE id=$8 RETURNING *`,
      [nombre, descripcion, precio, imagen_url, categoria_id, talla, color, id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Producto not found' });
    res.json(result.rows[0]);
  } catch (err: any) {
    console.error(err);
    if (err.code === '23503') {
      res.status(400).json({ error: 'Invalid categoria_id' });
    } else {
      res.status(500).json({ error: 'Error updating producto' });
    }
  }
};

export const remove = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    // prevent delete if referenced in detalle_pedido
    const check = await pool.query('SELECT 1 FROM detalle_pedido WHERE producto_id = $1 LIMIT 1', [id]);
    if (check.rows.length > 0) {
      return res.status(400).json({ error: 'Cannot delete producto with associated detalle_pedido' });
    }
    const result = await pool.query('DELETE FROM productos WHERE id = $1', [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Producto not found' });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error deleting producto' });
  }
};
