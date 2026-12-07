import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import authRouter from './routes/auth';
import categoriasRouter from './routes/categorias';
import productosRouter from './routes/productos';
import clientesRouter from './routes/clientes';
import pedidosRouter from './routes/pedidos';
import detallePedidoRouter from './routes/detalle-pedido';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send({ message: 'ELENVAR API is running' });
});

app.use('/api/auth', authRouter);
app.use('/api/categorias', categoriasRouter);
app.use('/api/productos', productosRouter);
app.use('/api/clientes', clientesRouter);
app.use('/api/pedidos', pedidosRouter);
app.use('/api/detalle-pedido', detallePedidoRouter);

const PORT = process.env.SERVER_PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
