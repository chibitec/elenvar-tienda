import { Request, Response } from 'express';
import pool from '../config/db';

export const getAll = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM clientes ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching clientes' });
  }
};

export const getById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM clientes WHERE id = $1', [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Cliente not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching cliente' });
  }
};

export const create = async (req: Request, res: Response) => {
  const { nombre, email, telefono, direccion } = req.body;
  if (typeof nombre !== 'string' || !nombre.trim() || typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: 'nombre y un email válido son obligatorios' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO clientes (nombre, email, telefono, direccion) VALUES ($1, $2, $3, $4) RETURNING *',
      [nombre, email, telefono, direccion]
    );
    res.status(201).json(result.rows[0]);
  } catch (err: any) {
    console.error(err);
    if (err.code === '23505') {
      res.status(400).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: 'Error creating cliente' });
    }
  }
};

export const update = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { nombre, email, telefono, direccion } = req.body;
  if (typeof nombre !== 'string' || !nombre.trim() || typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: 'nombre y un email válido son obligatorios' });
  }
  try {
    const result = await pool.query(
      'UPDATE clientes SET nombre=$1, email=$2, telefono=$3, direccion=$4 WHERE id=$5 RETURNING *',
      [nombre, email, telefono, direccion, id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Cliente not found' });
    res.json(result.rows[0]);
  } catch (err: any) {
    console.error(err);
    if (err.code === '23505') {
      res.status(400).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: 'Error updating cliente' });
    }
  }
};

export const remove = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    // prevent delete if client has orders
    const check = await pool.query('SELECT 1 FROM pedidos WHERE cliente_id = $1 LIMIT 1', [id]);
    if (check.rows.length > 0) {
      return res.status(400).json({ error: 'Cannot delete cliente with associated pedidos' });
    }
    const result = await pool.query('DELETE FROM clientes WHERE id = $1', [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Cliente not found' });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error deleting cliente' });
  }
};
