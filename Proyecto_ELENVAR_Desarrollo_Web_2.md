# Proyecto Final – Desarrollo Web 2
# ELENVAR | Contemporary Clothing

**Institución:** ITQ – Desarrollo de Software  
**Asignatura:** Desarrollo Web 2  
**Nivel:** Tercer nivel – Jornada nocturna  
**Tecnologías:** Angular, Node.js, Express y PostgreSQL  
**Marca ficticia:** ELENVAR  
**Descriptor:** CONTEMPORARY CLOTHING  
**Frase de marca:** *Elegancia que trasciende el tiempo.*  
**Mercado inicial:** Ecuador  
**Moneda:** USD  

---

## 1. Descripción general

El proyecto consiste en desarrollar una tienda en línea de ropa unisex para la marca ficticia **ELENVAR**. Los clientes podrán explorar un catálogo, buscar y filtrar productos, consultar detalles, agregar prendas a un carrito y registrar pedidos mediante un formulario de compra.

La aplicación contará también con un panel administrativo para gestionar productos, categorías y pedidos. El frontend se desarrollará con Angular y consumirá una API REST creada con Node.js y Express. La API se conectará a una base de datos PostgreSQL.

El trabajo debe evolucionar el proyecto **Tienda-API** desarrollado durante las clases, reutilizando únicamente las partes que sean compatibles con los requisitos y con la estructura real de la base de datos. Antes de modificar código existente, se debe revisar cómo funciona y verificar sus dependencias.

El objetivo es entregar una tienda funcional, probada y documentada, con una interfaz coherente con la identidad visual de ELENVAR.

## 2. Identidad de marca

### 2.1 Nombre y concepto

**ELENVAR** es una marca ficticia de ropa unisex contemporánea. Su identidad comunica elegancia, sobriedad, calidad y atemporalidad.

La dirección creativa tiene una inspiración conceptual sutil en la estética élfica y natural de la fantasía literaria: formas refinadas, conexión con la naturaleza, artesanía y permanencia. Esta referencia debe ser discreta. La tienda no será mercancía oficial de Tolkien y no utilizará personajes, nombres de lugares, símbolos, logotipos ni imágenes de películas protegidos como si fueran oficiales.

### 2.2 Elementos de marca

- **Nombre:** ELENVAR.
- **Descriptor:** CONTEMPORARY CLOTHING.
- **Frase:** “Elegancia que trasciende el tiempo”.
- **Tipo de negocio:** ropa unisex.
- **Estilo:** elegante, minimalista y contemporáneo.
- **Nivel de precios:** medio.
- **Público objetivo:** personas que buscan prendas versátiles, sobrias y combinables, con una apariencia cuidada.
- **Mercado inicial:** Ecuador.
- **Moneda:** dólares estadounidenses (USD).

### 2.3 Personalidad

La marca debe sentirse elegante, serena, natural y contemporánea. Evitar diseños recargados, colores estridentes, efectos excesivos, tipografías difíciles de leer y textos comerciales exagerados.

## 3. Dirección visual

### 3.1 Estilo de la tienda

La interfaz tendrá una estética **minimalista, editorial y elegante**. Debe dar protagonismo a las fotografías de las prendas, mantener una navegación sencilla y ofrecer una experiencia coherente en todas las pantallas.

### 3.2 Paleta de colores

| Nombre | Código | Aplicación sugerida |
|---|---|---|
| Forest | `#20251F` | Color oscuro principal, textos destacados y botones |
| Moss | `#747D63` | Acentos discretos y elementos secundarios |
| Sand | `#D8CFBD` | Fondos secundarios |
| Ivory | `#F1EEE6` | Fondo principal claro |
| Stone | `#AAA69A` | Bordes y textos secundarios |

Se debe comprobar que exista suficiente contraste entre el texto y el fondo.

### 3.3 Tipografía

- **Logotipo y títulos:** tipografía serif elegante, de apariencia editorial.
- **Textos, formularios y botones:** tipografía sans serif limpia y legible.
- **Logotipo:** preferentemente en mayúsculas, con espaciado amplio entre letras.
- **Jerarquía:** títulos claros, subtítulos discretos y textos de apoyo legibles.

Se pueden utilizar fuentes de Google Fonts u otras fuentes disponibles para web, manteniendo una combinación consistente.

### 3.4 Fotografía

Las fotografías deben mantener una dirección de arte uniforme:

- Fondos neutros o naturales.
- Iluminación suave.
- Composiciones limpias.
- Prendas claramente visibles.
- Encuadres consistentes.
- Imágenes editoriales para la portada y las secciones de marca.

Evitar mezclar imágenes con estilos visuales muy distintos.

### 3.5 Elementos de interfaz

La tienda puede incluir:

- Encabezado con logotipo, navegación y acceso al carrito.
- Menú de categorías.
- Banner principal o sección hero.
- Cuadrícula de productos.
- Tarjetas con imagen, nombre y precio.
- Botones sobrios y consistentes.
- Formularios con etiquetas y mensajes de validación.
- Pie de página con información de la marca.

El diseño debe adaptarse a computadoras, tabletas y teléfonos.

## 4. Catálogo inicial

Se propone comenzar con cinco categorías y quince productos ficticios, tres por categoría.

### 4.1 Categorías

1. Camisas.
2. Camisetas.
3. Pantalones.
4. Blazers.
5. Suéteres.

### 4.2 Cantidad y rangos de precio propuestos

| Categoría | Productos iniciales | Rango propuesto |
|---|---:|---:|
| Camisetas | 3 | USD 25–35 |
| Camisas | 3 | USD 35–50 |
| Pantalones | 3 | USD 40–55 |
| Suéteres | 3 | USD 40–60 |
| Blazers | 3 | USD 55–70 |
| **Total** | **15** | — |

Estos rangos son referencias para los datos ficticios de demostración, no precios de mercado verificados ni requisitos impuestos por el docente.

### 4.3 Datos de cada producto

Como mínimo, cada producto debe mostrar:

- Nombre.
- Descripción.
- Precio.
- Imagen.
- Categoría.

Se pueden contemplar también identificador, disponibilidad y fecha de creación, si resultan útiles para la administración. Estos campos adicionales son decisiones de diseño.

### 4.4 Tallas y colores

Al ser una tienda de ropa, se debe decidir cómo representar las tallas y los colores.

Una versión sencilla puede guardar talla y color como atributos del producto. Si se necesita controlar existencias distintas para cada combinación —por ejemplo, camiseta negra talla M y camiseta negra talla L— conviene crear una tabla adicional de variantes.

**Decisión pendiente antes de cerrar el modelo de datos:** determinar si el inventario se controlará por producto o por combinación de talla y color. No añadir complejidad si no es necesaria para el alcance académico.

## 5. Funcionalidades de la tienda para clientes

### 5.1 Página de inicio

Debe presentar la identidad de ELENVAR y facilitar el acceso al catálogo.

Elementos sugeridos:

- Logotipo y navegación.
- Imagen principal o banner.
- Frase de marca.
- Breve presentación de ELENVAR.
- Acceso al catálogo.
- Productos destacados, si se desea.
- Pie de página.

### 5.2 Catálogo

Debe mostrar los productos disponibles en una cuadrícula o lista.

Cada tarjeta debe incluir como mínimo:

- Imagen.
- Nombre.
- Precio.
- Categoría, cuando sea útil.
- Acceso al detalle del producto.

### 5.3 Búsqueda y filtros

El cliente debe poder:

- Buscar productos por texto.
- Filtrar productos por categoría.
- Consultar los resultados de acuerdo con los filtros aplicados.

La interfaz debe manejar correctamente el caso en que no existan resultados.

### 5.4 Detalle del producto

Al seleccionar un producto, mostrar:

- Imagen.
- Nombre.
- Descripción.
- Precio.
- Categoría.
- Talla y color, si se implementan.
- Opción para agregar al carrito.

### 5.5 Carrito

Debe permitir:

- Agregar productos.
- Ver los productos seleccionados.
- Cambiar cantidades.
- Eliminar productos.
- Calcular y mostrar el total.

El total debe actualizarse cuando cambien las cantidades o se elimine un artículo.

### 5.6 Checkout y registro del pedido

El checkout debe incluir un formulario para recopilar los datos necesarios del cliente y registrar el pedido.

Debe contemplar:

- Datos del cliente.
- Resumen de productos.
- Cantidades.
- Total.
- Validación de campos obligatorios.
- Confirmación del registro, si se considera conveniente.

Al completar el proceso, el sistema debe guardar el pedido y mostrar una confirmación con el número o identificador correspondiente.

**Alcance importante:** el requisito es registrar el pedido. No se exige integrar una pasarela de pago real. No se debe indicar que se ha cobrado dinero si no existe una integración de pagos.

### 5.7 Confirmación

Después de registrar correctamente el pedido, mostrar un mensaje de confirmación, el número o identificador del pedido y un resumen básico de la compra. Si ocurre un error, informar al usuario y no mostrar una confirmación falsa.

## 6. Panel administrativo

El panel administrativo permitirá gestionar los datos de la tienda y estará separado de la experiencia pública del cliente.

### 6.1 Productos

Implementar operaciones CRUD:

- Crear productos.
- Consultar productos.
- Editar productos.
- Eliminar productos o desactivarlos, según el diseño elegido.

El formulario debe permitir registrar los campos definidos en el modelo, como nombre, descripción, precio, imagen y categoría.

### 6.2 Categorías

Implementar:

- Crear categorías.
- Consultar categorías.
- Editar categorías.
- Eliminar categorías, evitando inconsistencias con productos relacionados.

### 6.3 Pedidos

Permitir:

- Consultar la lista de pedidos.
- Ver los detalles de cada pedido.
- Consultar los datos del cliente.
- Consultar productos y cantidades.
- Consultar el total.
- Cambiar el estado del pedido.

Los estados mínimos son:

1. Pendiente.
2. Enviado.
3. Entregado.

### 6.4 Autenticación administrativa

El documento académico menciona el inicio de sesión con JWT y la protección de rutas del panel como una funcionalidad **opcional**. Se recomienda implementarla si el tiempo lo permite, pero no debe confundirse con los requisitos mínimos obligatorios.

## 7. Arquitectura y tecnologías

### 7.1 Frontend

- Angular.
- TypeScript.
- Componentes para las distintas vistas.
- Rutas para navegar.
- Servicios para consumir la API mediante `HttpClient`.
- Formularios reactivos con validaciones.

### 7.2 Backend

- Node.js.
- Express.
- API REST.
- Arquitectura organizada en modelos, controladores y rutas.
- Variables de entorno mediante `.env`.
- Validación de datos.
- Códigos HTTP adecuados.

### 7.3 Base de datos

- PostgreSQL.
- Tablas relacionadas mediante claves primarias y foráneas.

### 7.4 Herramientas

| Herramienta | Uso |
|---|---|
| Visual Studio Code | Desarrollo |
| Node.js LTS | Ejecución del backend |
| pnpm | Gestión de paquetes, según configuración |
| Express | API REST |
| PostgreSQL | Base de datos |
| pg / pgAdmin | Conexión y administración de PostgreSQL |
| Angular CLI | Creación y ejecución de Angular |
| TypeScript | Desarrollo frontend |
| Postman | Pruebas de endpoints |
| Git y GitHub | Control de versiones |
| Navegador y herramientas de desarrollo | Pruebas y depuración |

Registrar en el README las versiones utilizadas para facilitar la reproducción del entorno.

## 8. Diseño de la base de datos

El documento académico establece cinco tablas principales:

1. `categorias`
2. `productos`
3. `clientes`
4. `pedidos`
5. `detalle_pedido`

Deben estar relacionadas mediante claves foráneas.

### 8.1 Propósito de las tablas

| Tabla | Propósito |
|---|---|
| `categorias` | Almacenar las categorías de ropa |
| `productos` | Almacenar los productos del catálogo |
| `clientes` | Almacenar los datos de los clientes |
| `pedidos` | Registrar los pedidos |
| `detalle_pedido` | Registrar productos y cantidades de cada pedido |

### 8.2 Relaciones generales

- Una categoría puede estar asociada a varios productos.
- Un cliente puede realizar varios pedidos.
- Un pedido puede contener varios registros de detalle.
- Cada detalle pertenece a un pedido y referencia un producto.

### 8.3 Integridad de datos

- Definir claves primarias.
- Definir claves foráneas.
- Establecer restricciones para campos obligatorios.
- Validar precios y cantidades.
- Evitar operaciones que dejen pedidos o detalles inconsistentes.
- Definir cómo se manejará la eliminación de productos o categorías relacionados con pedidos.

### 8.4 Extensiones

Una tabla de variantes de talla/color puede agregarse si se decide controlar existencias por combinación. No forma parte de las cinco tablas mínimas enumeradas por el documento académico; sería una ampliación del modelo.

No agregar tablas o módulos adicionales sin una necesidad funcional clara.

## 9. API REST con Express

La API será el punto de comunicación entre Angular y PostgreSQL.

### 9.1 Organización

Separar las responsabilidades:

- **Modelos:** acceso y operaciones sobre los datos.
- **Controladores:** lógica de cada operación y respuestas HTTP.
- **Rutas:** definición de endpoints.
- **Configuración:** conexión a la base de datos y variables de entorno.
- **Middlewares:** validaciones y controles previos, cuando sean necesarios.

La estructura final debe respetar la organización real del proyecto existente cuando sea coherente. No cambiar nombres de carpetas o archivos sin comprobar importaciones y dependencias.

### 9.2 Recursos de la API

La API debe permitir las operaciones necesarias para:

- Consultar categorías.
- Crear, consultar, actualizar y eliminar categorías.
- Consultar productos.
- Crear, consultar, actualizar y eliminar productos.
- Registrar clientes, cuando corresponda al proceso de compra.
- Registrar pedidos.
- Consultar pedidos y detalles.
- Cambiar el estado de un pedido.

Los nombres exactos de rutas y métodos HTTP se definirán durante la implementación. Deben ser consistentes y documentarse en el README y en Postman.

### 9.3 Códigos HTTP

| Código | Uso general |
|---|---|
| `200 OK` | Solicitud procesada correctamente |
| `201 Created` | Registro creado |
| `204 No Content` | Operación correcta sin contenido de respuesta |
| `400 Bad Request` | Datos inválidos o solicitud incorrecta |
| `404 Not Found` | Recurso no encontrado |

Validar los datos antes de insertarlos o modificarlos. Cuando una operación falle, responder con información comprensible.

### 9.4 Variables de entorno

Guardar los datos de conexión y otros valores de configuración en un archivo `.env` local. No subir contraseñas, tokens ni credenciales al repositorio público.

Incluir un archivo de ejemplo, como `.env.example`, con los nombres de las variables necesarias y valores ilustrativos no sensibles.

## 10. Frontend con Angular

### 10.1 Componentes de referencia

Se pueden separar las vistas en componentes como:

- Inicio.
- Catálogo.
- Tarjeta de producto.
- Detalle del producto.
- Carrito.
- Checkout.
- Confirmación del pedido.
- Inicio de sesión administrativo, si se implementa.
- Panel administrativo.
- Gestión de productos.
- Gestión de categorías.
- Gestión de pedidos.

La separación definitiva dependerá de la estructura del proyecto. No es obligatorio crear un componente por cada elemento si no aporta claridad.

### 10.2 Rutas

Definir rutas para las vistas públicas y administrativas. Proteger las rutas administrativas si se implementa autenticación.

### 10.3 Servicios HTTP

Utilizar servicios de Angular para centralizar las peticiones a la API. Evitar duplicar directamente la lógica de comunicación con el backend dentro de distintos componentes.

### 10.4 Formularios

Utilizar formularios reactivos para:

- Checkout.
- Creación y edición de productos.
- Creación y edición de categorías.
- Inicio de sesión, si se implementa.

Validar los campos obligatorios y mostrar mensajes de error claros.

### 10.5 Responsive y accesibilidad

La interfaz debe poder utilizarse en computadoras, tabletas y teléfonos. Procurar:

- Contraste suficiente.
- Etiquetas visibles en formularios.
- Textos legibles.
- Navegación comprensible.
- Botones con nombres claros.
- Texto alternativo en imágenes cuando corresponda.

## 11. Pruebas

### 11.1 Pruebas con Postman

Preparar una colección que permita comprobar:

- Consulta de categorías.
- Creación y edición de categorías.
- Consulta de productos.
- Creación y edición de productos.
- Eliminación o desactivación de productos.
- Registro de pedidos.
- Consulta de pedidos y detalles.
- Cambio de estado.
- Respuestas ante datos inválidos.
- Respuestas cuando un recurso no existe.

### 11.2 Prueba del recorrido del cliente

1. Abrir la página de inicio.
2. Entrar al catálogo.
3. Buscar un producto.
4. Filtrar por categoría.
5. Abrir el detalle.
6. Agregarlo al carrito.
7. Modificar la cantidad.
8. Eliminar un producto.
9. Completar el checkout.
10. Registrar el pedido.
11. Ver la confirmación y el número del pedido.

### 11.3 Prueba del recorrido administrativo

1. Acceder al panel.
2. Crear un producto.
3. Editar un producto.
4. Consultar categorías.
5. Crear o modificar una categoría.
6. Consultar pedidos.
7. Abrir el detalle de un pedido.
8. Cambiar su estado.

### 11.4 Casos de error

Probar al menos:

- Formulario incompleto.
- Precio o cantidad inválidos.
- Producto inexistente.
- Categoría inexistente.
- Pedido sin detalles.
- Error de conexión con API o base de datos.
- Carrito vacío al intentar continuar.

No presentar una funcionalidad opcional como implementada o probada si no se desarrolló.

## 12. Control de versiones

El frontend y backend deben estar en un repositorio público de GitHub. Realizar al menos un commit por cada avance significativo, evitando concentrar todo el trabajo en un único commit final.

Ejemplos de mensajes:

- `Inicializa estructura del backend`
- `Crea modelo de categorías`
- `Implementa consulta de productos`
- `Construye catálogo en Angular`
- `Agrega carrito de compras`
- `Implementa registro de pedidos`
- `Agrega panel administrativo`
- `Corrige validaciones del checkout`

No subir `.env` real, contraseñas, tokens, `node_modules` ni archivos temporales innecesarios.

## 13. Despliegue

El proyecto debe publicarse en la nube si es posible. El documento académico menciona como alternativas Render o Railway para API y PostgreSQL, y Vercel o Netlify para Angular.

La disponibilidad y las condiciones de los planes gratuitos pueden cambiar; revisarlas antes del despliegue.

Comprobar:

- Angular se comunica con la API desplegada.
- La API se conecta a PostgreSQL.
- Las variables de entorno están configuradas.
- Las imágenes cargan correctamente.
- Las rutas funcionan al recargar el navegador.
- Los datos creados permanecen en la base de datos.

Si no se logra desplegar, el documento permite entregar un video de entre 3 y 5 minutos que muestre el sistema funcionando.

## 14. Fases de desarrollo

Esta secuencia es una propuesta para organizar el trabajo; no sustituye los requisitos del docente.

### Fase 1. Revisión y planificación

- Revisar el proyecto Tienda-API existente.
- Identificar qué funcionalidades funcionan.
- Revisar la estructura del backend.
- Verificar la conexión a PostgreSQL.
- Inspeccionar tablas y relaciones existentes.
- Comparar el estado actual con los requisitos de ELENVAR.
- Definir qué se reutiliza y qué debe corregirse o desarrollarse.
- Resolver la decisión de tallas y colores.

**Resultado:** diagnóstico del código existente y alcance técnico definido.

### Fase 2. Base de datos

- Definir tablas y campos.
- Elegir tipos de datos y restricciones.
- Crear claves primarias y foráneas.
- Comprobar relaciones.
- Crear el script SQL.
- Insertar categorías y productos de prueba.
- Verificar consultas y relaciones.

**Resultado:** base de datos PostgreSQL funcional y script reproducible.

### Fase 3. Backend

- Configurar Node.js y Express.
- Configurar conexión a PostgreSQL.
- Organizar modelos, controladores y rutas.
- Implementar operaciones de categorías.
- Implementar operaciones de productos.
- Implementar registro de clientes y pedidos.
- Implementar consulta de pedidos y detalles.
- Implementar actualización de estados.
- Añadir validaciones y códigos HTTP.
- Probar endpoints con Postman.

**Resultado:** API funcional conectada a la base de datos.

### Fase 4. Estructura del frontend

- Crear o revisar el proyecto Angular.
- Configurar rutas.
- Crear componentes principales.
- Crear servicios para consumir la API.
- Comprobar consultas de categorías y productos.
- Implementar formularios reactivos y validaciones.

**Resultado:** estructura de navegación y comunicación con el backend.

### Fase 5. Tienda pública

- Diseñar la página de inicio de ELENVAR.
- Implementar catálogo.
- Mostrar imágenes, nombres y precios.
- Implementar búsqueda y filtro.
- Implementar detalle del producto.
- Implementar carrito.
- Implementar checkout.
- Registrar pedidos en la base de datos.
- Mostrar confirmación.

**Resultado:** recorrido de compra funcional.

### Fase 6. Panel administrativo

- Crear la interfaz administrativa.
- Implementar CRUD de productos.
- Implementar CRUD de categorías.
- Implementar listado y detalle de pedidos.
- Implementar cambio de estado.
- Implementar JWT y protección de rutas si el tiempo lo permite.

**Resultado:** administración funcional del catálogo y pedidos.

### Fase 7. Diseño y pruebas

- Aplicar identidad visual a todas las vistas.
- Revisar colores y tipografías.
- Revisar fotografías y tarjetas.
- Comprobar diseño responsive.
- Probar formularios y errores.
- Probar endpoints en Postman.
- Probar el flujo de compra en el navegador.
- Corregir errores.

**Resultado:** aplicación coherente y probada.

### Fase 8. Despliegue y documentación

- Preparar repositorio público.
- Revisar commits.
- Configurar despliegue.
- Verificar funcionamiento publicado.
- Completar README.
- Exportar script SQL.
- Exportar colección de Postman.
- Preparar informe PDF.
- Grabar video de demostración de 3–5 minutos si no se entrega URL desplegada.

**Resultado:** entregables listos para evaluación.

## 15. Alcance del proyecto

### 15.1 Requisitos mínimos del documento académico

- Tienda en línea con Angular, Express y PostgreSQL.
- Catálogo con imagen, precio y categoría.
- Búsqueda y filtro por categoría.
- Detalle del producto.
- Carrito: agregar, cambiar cantidad, eliminar y calcular total.
- Formulario de checkout que registre el pedido.
- Confirmación con número de pedido.
- Panel administrativo.
- CRUD de productos y categorías.
- Lista de pedidos con detalles.
- Cambio de estado: pendiente, enviado y entregado.
- Tablas `categorias`, `productos`, `clientes`, `pedidos` y `detalle_pedido`, relacionadas con claves foráneas.
- API Express organizada en modelos, controladores y rutas.
- Archivo `.env`.
- Validación de datos y códigos HTTP apropiados.
- Angular con componentes, rutas, servicios HttpClient y formularios reactivos.
- Diseño responsive y accesibilidad.
- Repositorio público de GitHub con avances.
- Informe PDF.
- Repositorio con frontend y backend y README.
- URL de la tienda desplegada o, si no se despliega, video de 3–5 minutos.
- Script SQL.
- Colección de Postman.

### 15.2 Decisiones propias de ELENVAR

- Marca ficticia ELENVAR.
- Ropa unisex.
- Estética minimalista, elegante y contemporánea.
- Inspiración conceptual sutil en naturaleza y fantasía literaria.
- Paleta Forest, Moss, Sand, Ivory y Stone.
- Frase “Elegancia que trasciende el tiempo”.
- Descriptor “CONTEMPORARY CLOTHING”.
- Cinco categorías iniciales.
- Quince productos de demostración.
- Rangos de precios propuestos en USD.

Estas decisiones definen el contenido y la identidad de la tienda; no son requisitos técnicos impuestos por el documento académico.

### 15.3 Funcionalidades opcionales o ampliaciones

- Inicio de sesión administrativo con JWT y protección de rutas.
- Inventario por combinación de talla y color.
- Tabla adicional de variantes.
- Productos destacados o dashboard con estadísticas.

No implementar ampliaciones antes de completar y probar los requisitos mínimos.

### 15.4 Fuera del alcance inicial

No se considera necesario implementar:

- Pasarela de pago real.
- Cobros con tarjetas o integración bancaria.
- Facturación electrónica.
- Seguimiento logístico en tiempo real.
- Aplicación móvil nativa.
- Programa de puntos o fidelización.
- Gestión de proveedores.
- Gestión de múltiples bodegas o sucursales.
- Recomendaciones mediante inteligencia artificial.

Estas funciones podrían considerarse en el futuro, pero no forman parte del alcance mínimo descrito.

## 16. Entregables académicos

De acuerdo con el documento del proyecto, preparar:

1. **Informe PDF:** utilizar la plantilla del docente, completar los datos y respetar las indicaciones de formato.
2. **Repositorio público de GitHub:** incluir frontend y backend, con instrucciones de ejecución en el README.
3. **URL de la tienda desplegada:** si no se logra desplegar, entregar un video de 3 a 5 minutos que muestre el funcionamiento.
4. **Script SQL:** incluir la creación de las tablas y los elementos necesarios para reconstruir la base de datos.
5. **Colección de Postman:** incluir las peticiones utilizadas para probar la API.

### 16.1 Informe

Seguir la estructura de la plantilla académica. El documento solicita describir fases, procedimientos técnicos y resultados; incluir análisis crítico; redactar al menos tres conclusiones relacionadas con objetivos específicos; y utilizar referencias bibliográficas en formato APA 7 cuando corresponda.

Incluir evidencias en anexos, como capturas de pantalla, tablas, diagramas u otros materiales de apoyo.

## 17. README del repositorio

El README debe explicar cómo ejecutar el proyecto desde cero.

Incluir como mínimo:

- Nombre y descripción de ELENVAR.
- Tecnologías utilizadas.
- Requisitos previos.
- Estructura general del repositorio.
- Pasos para instalar dependencias.
- Configuración de PostgreSQL.
- Instrucciones para ejecutar el script SQL.
- Variables necesarias en `.env`, sin credenciales reales.
- Comando para iniciar el backend.
- Comando para iniciar Angular.
- Endpoints principales.
- Instrucciones para importar y utilizar la colección de Postman.
- URL de despliegue, si existe.

Una persona que descargue el repositorio debe poder comprender cómo ejecutar el proyecto siguiendo las instrucciones.

## 18. Lista de verificación final

- [ ] La identidad visual de ELENVAR está aplicada de forma consistente.
- [ ] PostgreSQL contiene las tablas requeridas y sus relaciones.
- [ ] El script SQL permite reconstruir la base de datos.
- [ ] Express se conecta correctamente a PostgreSQL.
- [ ] La API permite gestionar productos y categorías.
- [ ] La API permite registrar y consultar pedidos.
- [ ] Se pueden actualizar los estados de los pedidos.
- [ ] Angular consume la API mediante servicios HttpClient.
- [ ] El catálogo muestra imágenes, nombres y precios.
- [ ] La búsqueda y el filtro por categoría funcionan.
- [ ] El detalle del producto funciona.
- [ ] El carrito permite agregar, modificar cantidades y eliminar productos.
- [ ] El total del carrito se calcula correctamente.
- [ ] El checkout valida datos y registra un pedido.
- [ ] La confirmación muestra el identificador del pedido.
- [ ] El panel permite gestionar productos y categorías.
- [ ] El panel permite consultar pedidos y cambiar su estado.
- [ ] Los formularios muestran validaciones y errores comprensibles.
- [ ] La interfaz se adapta a distintos tamaños de pantalla.
- [ ] Los endpoints principales están probados en Postman.
- [ ] El repositorio público contiene frontend y backend.
- [ ] El README permite ejecutar el proyecto.
- [ ] Se preparó el informe PDF.
- [ ] Se incluyeron el script SQL y la colección de Postman.
- [ ] Se incluyó la URL desplegada o el video de demostración requerido.

## 19. Principio de trabajo y resultado esperado

La prioridad es construir primero una versión funcional que cumpla los requisitos académicos. Después se debe mejorar el diseño, la experiencia de usuario y las funcionalidades opcionales.

No agregar complejidad por adelantado. Probar cada fase antes de avanzar a la siguiente. Los cambios en la base de datos deben hacerse después de revisar el modelo existente y comprender qué partes del código dependen de él.

**Resultado final esperado:** una tienda e-commerce funcional para la marca ficticia **ELENVAR – Contemporary Clothing**, desarrollada con Angular, Node.js, Express y PostgreSQL, con catálogo público, carrito, registro de pedidos y panel administrativo, acompañada de la documentación y los entregables solicitados por el docente.
