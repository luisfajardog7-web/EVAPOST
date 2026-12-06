# EVAPOST API

API REST desacoplada en Node.js para la gestion de usuarios, roles y estados en MySQL,
y el catalogo de productos en SQLite. Las rutas de negocio estan protegidas con JWT
de 60 segundos de vigencia.

## Tecnologias

- Node.js >= 22.5 (usa `node:sqlite` nativo)
- Express 5
- MySQL (usuarios, roles, estados)
- SQLite (productos)
- JSON Web Token (60 segundos)
- bcryptjs
- Zod

## Arquitectura

```text
src/
├── config/          # variables de entorno y conexiones
├── controllers/     # capa HTTP
├── services/        # reglas de negocio
├── models/          # acceso a datos (SQL)
├── routes/          # endpoints y proteccion
├── middlewares/     # JWT, roles, validacion y errores
├── validators/      # esquemas Zod
├── database/        # creacion de esquemas y seeds
├── utils/
├── app.js
└── server.js
```

Flujo: `routes -> controllers -> services -> models -> bases de datos`.

## Requisitos

- Node.js 22.5 o superior.
- MySQL 8 o superior en ejecucion.
- No requiere instalar SQLite.

## Instalacion

```bash
git clone https://github.com/luisfajardog7-web/evapost.git
cd evapost
npm install
```

Crea el archivo `.env` a partir de `.env.example`:

```bash
copy .env.example .env
```

Configura tus credenciales de MySQL en `.env`:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=evapost_auth
SQLITE_FILE=./database/sqlite/evapost.db
JWT_EXPIRES_IN_SECONDS=60
```

> En MySQL 8+ con `caching_sha2_password` sobre localhost se usa
> `allowPublicKeyRetrieval: true` en el pool (solo desarrollo).

## Inicializar las bases de datos

```bash
npm run db:init
```

Esto crea la base `evapost_auth`, las tablas `roles`, `statuses`, `users`,
el usuario administrador y el archivo SQLite con productos de ejemplo.

## Ejecutar

```bash
npm run dev
```

API: `http://localhost:3000/api`

## Usuario inicial

| Campo    | Valor                   |
| -------- | ----------------------- |
| Email    | `admin@evapost.local` |
| Password | `Admin123!`           |
| Rol      | `admin`               |

## Autenticacion

`POST /api/auth/login` devuelve un JWT con vigencia de **60 segundos**:

```json
{
  "accessToken": "eyJ...",
  "tokenType": "Bearer",
  "expiresIn": 60
}
```

Envia el token en las rutas protegidas:

```http
Authorization: Bearer <token>
```

Pasados los 60 segundos, la API responde `401 Token expirado`.

## Endpoints

| Metodo | Ruta                  | Protegida | Rol        |
| ------ | --------------------- | --------- | ---------- |
| GET    | `/api/health`       | No        | -          |
| POST   | `/api/auth/login`   | No        | -          |
| GET    | `/api/auth/me`      | Si        | Cualquiera |
| GET    | `/api/users`        | Si        | admin      |
| GET    | `/api/users/:id`    | Si        | admin      |
| POST   | `/api/users`        | Si        | admin      |
| PUT    | `/api/users/:id`    | Si        | admin      |
| DELETE | `/api/users/:id`    | Si        | admin      |
| GET    | `/api/roles`        | Si        | admin      |
| POST   | `/api/roles`        | Si        | admin      |
| PUT    | `/api/roles/:id`    | Si        | admin      |
| DELETE | `/api/roles/:id`    | Si        | admin      |
| GET    | `/api/statuses`     | Si        | admin      |
| POST   | `/api/statuses`     | Si        | admin      |
| PUT    | `/api/statuses/:id` | Si        | admin      |
| DELETE | `/api/statuses/:id` | Si        | admin      |
| GET    | `/api/products`     | Si        | Cualquiera |
| GET    | `/api/products/:id` | Si        | Cualquiera |
| POST   | `/api/products`     | Si        | admin      |
| PUT    | `/api/products/:id` | Si        | admin      |
| DELETE | `/api/products/:id` | Si        | admin      |

## Pruebas en Postman

1. Importar `postman/EVAPOST.postman_collection.json` y
   `postman/EVAPOST.postman_environment.json`.
2. Ejecutar Login para guardar el token automaticamente.
3. Consumir productos antes de 60 segundos.
4. Esperar 61 segundos y verificar `401 Token expirado`.
5. Probar el CRUD completo de productos.

Puedes guardar las capturas de Postman en la carpeta `docs/`.

## Notas

- No subir `.env` ni `node_modules` al repositorio.
- Cambiar `JWT_SECRET` en produccion.
- El token dura 60 segundos por requisito academico.
