import { Request, Response } from 'express';
import pool from '../config/db';

export const getAll = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM categorias ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching categorias' });
  }
};

export const getById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM categorias WHERE id = $1', [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Categoria not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching categoria' });
  }
};

export const create = async (req: Request, res: Response) => {
  const { nombre, descripcion } = req.body;
  if (typeof nombre !== 'string' || !nombre.trim() || (descripcion !== undefined && typeof descripcion !== 'string')) {
    return res.status(400).json({ error: 'nombre es obligatorio y descripcion debe ser texto' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO categorias (nombre, descripcion) VALUES ($1, $2) RETURNING *',
      [nombre, descripcion]
    );
    res.status(201).json(result.rows[0]);
  } catch (err: any) {
    console.error(err);
    if (err.code === '23505') {
      // unique violation
      res.status(400).json({ error: 'Nombre de categoria ya existe' });
    } else {
      res.status(500).json({ error: 'Error creating categoria' });
    }
  }
};

export const update = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { nombre, descripcion } = req.body;
  if (typeof nombre !== 'string' || !nombre.trim() || (descripcion !== undefined && typeof descripcion !== 'string')) {
    return res.status(400).json({ error: 'nombre es obligatorio y descripcion debe ser texto' });
  }
  try {
    const result = await pool.query(
      'UPDATE categorias SET nombre = $1, descripcion = $2 WHERE id = $3 RETURNING *',
      [nombre, descripcion, id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Categoria not found' });
    res.json(result.rows[0]);
  } catch (err: any) {
    console.error(err);
    if (err.code === '23505') {
      res.status(400).json({ error: 'Nombre de categoria ya existe' });
    } else {
      res.status(500).json({ error: 'Error updating categoria' });
    }
  }
};

export const remove = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    // prevent delete if there are productos referencing
    const check = await pool.query('SELECT 1 FROM productos WHERE categoria_id = $1 LIMIT 1', [id]);
    if (check.rows.length > 0) {
      return res.status(400).json({ error: 'Cannot delete categoria with associated productos' });
    }
    const result = await pool.query('DELETE FROM categorias WHERE id = $1', [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Categoria not found' });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error deleting categoria' });
  }
};
