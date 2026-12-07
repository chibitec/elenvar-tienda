# ELENVAR — Contemporary Clothing

Tienda de ropa unisex para el proyecto final de Desarrollo Web 2. El repositorio contiene una API REST en Express/TypeScript, el esquema y catálogo de demostración para PostgreSQL, y una aplicación Angular con tienda pública, carrito, checkout y un panel administrativo básico.

## Tecnologías presentes

- Backend: Node.js, Express 4, TypeScript, `pg`, `dotenv` y `cors`.
- Base de datos: PostgreSQL.
- Frontend: Angular 22.3 y TypeScript.
- Gestores: pnpm en el backend y npm en el frontend (según los archivos de lock actuales).

## Estructura actual

```text
backend/
  database.sql               # Tablas, índices y catálogo inicial de 15 productos
  .env.example               # Variables requeridas
  src/config/db.ts           # Pool PostgreSQL
  src/controllers/           # Controladores REST
  src/models/pedidosModel.ts # Creación transaccional de pedidos
  src/routes/                # Rutas por recurso
frontend/src/app/            # Tienda pública, carrito, checkout y panel administrativo
Proyecto_ELENVAR_Desarrollo_Web_2.md # Requisitos y plan del proyecto
```

## Preparación local

Requisitos: Node.js LTS, PostgreSQL y pnpm instalado (`npm install --global pnpm`). Crea la base `elenvar` y ejecuta desde la raíz:

```bash
psql -U postgres -d elenvar -f backend/database.sql
```

El script crea las tablas si faltan y carga cinco categorías y quince productos de demostración. Las inserciones semilla son repetibles y no duplican categorías ni productos. También consolida la categoría antigua `Su�teres` en `Suéteres`, reasignando los productos existentes para conservarlos.

En `backend/`, copia `.env.example` a `.env` y configura tus credenciales locales. No publiques el `.env` real.

```bash
cd backend
pnpm install
pnpm dev
```

La API inicia en `http://localhost:3000`. Para compilar: `pnpm build`; para iniciar la compilación: `pnpm start`.

En otra terminal:

```bash
cd frontend
npm install
npm start
```

Angular sirve la aplicación en `http://localhost:4200`. La tienda consulta la API. El carrito se conserva en el navegador; el checkout registra al cliente y el pedido de forma transaccional y muestra la confirmación con su identificador. El panel administrativo está en `http://localhost:4200/admin` y solicita las credenciales definidas en `ADMIN_USERNAME` y `ADMIN_PASSWORD` en `backend/.env`.

## API disponible

Todas las rutas usan el prefijo `http://localhost:3000/api` y reciben/devuelven JSON.

| Recurso | Rutas | Uso |
|---|---|---|
| Autenticación | `POST /auth/login` | Devuelve un JWT de una hora para administración. |
| Categorías | `GET /categorias`, `GET /categorias/:id`, `POST /categorias`, `PUT /categorias/:id`, `DELETE /categorias/:id` | Lecturas públicas; escritura requiere `Authorization: Bearer <token>`. No permite eliminar categorías usadas. |
| Productos | `GET /productos`, `GET /productos/:id`, `POST /productos`, `PUT /productos/:id`, `DELETE /productos/:id` | Lecturas públicas; escritura requiere JWT. Listado admite `q` y `categoria_id`. |
| Clientes | `GET /clientes`, `GET /clientes/:id`, `POST /clientes`, `PUT /clientes/:id`, `DELETE /clientes/:id` | Requiere JWT administrativo. |
| Pedidos | `GET /pedidos`, `GET /pedidos/:id`, `POST /pedidos`, `POST /pedidos/checkout`, `PUT /pedidos/:id/estado`, `DELETE /pedidos/:id` | Solo `POST /pedidos/checkout` es público; las consultas y operaciones administrativas requieren JWT. |
| Detalle | `GET /detalle-pedido/:pedidoId` | Requiere JWT administrativo. El checkout devuelve el resumen necesario para su confirmación pública. |

### Ejemplos de cuerpos

Crear producto:

```json
{"nombre":"Camisa Lino","descripcion":"Lino ligero","precio":42,"imagen_url":"https://ejemplo.com/camisa.jpg","categoria_id":1,"talla":"M","color":"Ivory"}
```

Crear cliente:

```json
{"nombre":"Nombre Apellido","email":"cliente@ejemplo.com","telefono":"0990000000","direccion":"Quito, Ecuador"}
```

Crear pedido (el servidor toma los precios actuales de productos en PostgreSQL; no envíes `precio_unitario`):

```json
{"cliente_id":1,"detalle":[{"producto_id":16,"cantidad":2}]}
```

Cambiar estado:

```json
{"estado":"enviado"}
```

Checkout público (el servidor calcula el total con los precios actuales; no envíes precios desde el navegador):

```json
{"cliente":{"nombre":"Nombre Apellido","email":"cliente@ejemplo.com","telefono":"0990000000","direccion":"Quito, Ecuador"},"detalle":[{"producto_id":16,"cantidad":2}]}
```

Estados permitidos: `pendiente`, `enviado`, `entregado`. Respuestas previstas: `200` consulta/actualización, `201` creación, `204` eliminación, `400` entrada inválida o referencia inexistente, `404` recurso inexistente y `500` error interno.

## Limitaciones actuales

- La sesión administrativa expira en una hora; volver a iniciar sesión renueva el acceso.
- Los controladores de categorías, productos y clientes todavía consultan PostgreSQL directamente; el flujo transaccional de pedidos está en la capa de modelo.
- El checkout no procesa pagos; únicamente registra el pedido, como establece el alcance.
- Las imágenes y fuentes usan URLs externas y requieren conexión a internet para mostrarse con su dirección de arte completa.
- El informe PDF y su versión editable se entregan por separado. El despliegue público y el video alternativo siguen pendientes.

## Pruebas manuales de API

Importa `postman_smoke_collection.json` en Postman para comprobar consultas y validaciones sin crear registros permanentes. Antes de ejecutarla, configura las variables `adminUsername` y `adminPassword` con los valores de `backend/.env`; la colección obtiene el JWT para las rutas administrativas. `postman_collection.json` conserva ejemplos manuales de operaciones CRUD; sus solicitudes de escritura requieren el JWT y pueden agregar o modificar registros.


