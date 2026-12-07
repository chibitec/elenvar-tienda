import { PoolClient } from 'pg';
import pool from '../config/db';

export interface ItemPedidoInput {
  producto_id: number;
  cantidad: number;
}

export interface ClienteCheckoutInput {
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
}

async function insertarPedido(client: PoolClient, clienteId: number, items: ItemPedidoInput[]) {
  let total = 0;
  const lineas: Array<ItemPedidoInput & { precio_unitario: string; producto_nombre: string; imagen_url: string | null }> = [];

  for (const item of items) {
    const producto = await client.query('SELECT id, precio, nombre, imagen_url FROM productos WHERE id = $1', [item.producto_id]);
    if (producto.rowCount === 0) {
      const error = new Error(`El producto ${item.producto_id} no existe`);
      error.name = 'ProductoNoExisteError';
      throw error;
    }

    const precioUnitario = Number(producto.rows[0].precio);
    total += precioUnitario * item.cantidad;
    lineas.push({
      ...item,
      precio_unitario: producto.rows[0].precio,
      producto_nombre: producto.rows[0].nombre,
      imagen_url: producto.rows[0].imagen_url,
    });
  }

  const pedido = await client.query(
    'INSERT INTO pedidos (cliente_id, total) VALUES ($1, $2) RETURNING *',
    [clienteId, total.toFixed(2)]
  );

  for (const linea of lineas) {
    await client.query(
      'INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES ($1, $2, $3, $4)',
      [pedido.rows[0].id, linea.producto_id, linea.cantidad, linea.precio_unitario]
    );
  }

  return { ...pedido.rows[0], detalle: lineas };
}

/** Registra un pedido para un cliente previamente existente. */
export async function createPedido(clienteId: number, items: ItemPedidoInput[]) {
  const client: PoolClient = await pool.connect();

  try {
    await client.query('BEGIN');

    const cliente = await client.query('SELECT id FROM clientes WHERE id = $1', [clienteId]);
    if (cliente.rowCount === 0) {
      const error = new Error('El cliente no existe');
      error.name = 'ClienteNoExisteError';
      throw error;
    }

    const pedido = await insertarPedido(client, clienteId, items);
    await client.query('COMMIT');
    return pedido;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

/** Crea o reutiliza el cliente y registra su pedido en una sola transacción. */
export async function createCheckout(cliente: ClienteCheckoutInput, items: ItemPedidoInput[]) {
  const client: PoolClient = await pool.connect();

  try {
    await client.query('BEGIN');

    const inserted = await client.query(
      `INSERT INTO clientes (nombre, email, telefono, direccion)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO NOTHING
       RETURNING id`,
      [cliente.nombre, cliente.email, cliente.telefono, cliente.direccion]
    );

    let clienteId: number | undefined = inserted.rows[0]?.id;
    if (!clienteId) {
      const existing = await client.query('SELECT id FROM clientes WHERE email = $1', [cliente.email]);
      if (existing.rowCount === 0) throw new Error('No se pudo recuperar el cliente del checkout');
      clienteId = Number(existing.rows[0].id);
    }

    const pedido = await insertarPedido(client, clienteId, items);
    await client.query('COMMIT');
    return pedido;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}
