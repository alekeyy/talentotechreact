# GPU Seller · E-commerce de placas de video

Proyecto final del curso de React de **Talento Tech** para el cliente ficticio **Talento Lab**: una tienda online de placas de video con carrito, login, panel de administración y catálogo guardado en Firebase.

🔗 **Sitio publicado:** https://alekeyy.github.io/talentotechreact/

## Funcionalidades (requerimientos de la entrega final)

| Requerimiento | Cómo está resuelto |
| --- | --- |
| **1.1** Carrito con Context API | `CarritoContext` (`useCarrito`): agregar desde el catálogo o el detalle, incrementar y decrementar con límite de stock, eliminar, vaciar, total y contador en el menú |
| **1.2** Autenticación | `AuthContext` con Firebase Authentication: registro, login, perfil y logout (que además vacía el carrito y la búsqueda) |
| **1.2** Rutas protegidas | `ProtectedRoute`: `/perfil` pide sesión; `/alta` y `/admin/cupones` piden rol `admin` |
| **2.1** CRUD de productos | Formulario controlado con validaciones, alta con imagen en ImgBB, edición y baja con modal de confirmación |
| **2.1** Cupones (extra) | Alta y baja de cupones de descuento, solo para administradores |
| **2.2** Carga y errores | Spinners de React-Bootstrap y mensajes de error en cada consulta a Firestore; notificaciones con React Toastify |
| **3** Diseño y responsividad | Mobile-first con la grilla de React-Bootstrap adaptada al sistema de diseño propio, styled-components en el panel de gestión, React Icons con etiquetas ARIA y React Helmet para título y descripción por página. Se eligió Bootstrap en lugar de Tailwind, como permite la consigna |
| **4.1** Búsqueda | Barra en el header que filtra por nombre o categoría mientras escribís |
| **4.2** Paginación | Firestore con `orderBy` + `limit` + `startAfter` ("Cargar más" / "Ver menos") |
| **5** Despliegue | Repositorio público y deploy automático en GitHub Pages. Code splitting con `React.lazy`, librerías en archivos separados e imágenes con `loading="lazy"` |

## Tecnologías

React 19 · Vite · React Router 7 · Firebase (Firestore y Authentication) · React-Bootstrap / Bootstrap 5 · styled-components · React Icons · React Toastify · react-helmet-async · ImgBB (imágenes)

## Cómo correrlo en tu computadora

### Requisitos

- [Node.js](https://nodejs.org/) 20.6 o superior (los scripts usan `--env-file`)
- Un proyecto de [Firebase](https://console.firebase.google.com/) con **Firestore** y **Authentication (correo y contraseña)** activados
- Una clave de API de [ImgBB](https://api.imgbb.com/) (solo para subir imágenes de productos)

### Pasos

1. Cloná el repositorio e instalá las dependencias:

   ```bash
   git clone https://github.com/alekeyy/talentotechreact.git
   cd talentotechreact
   npm install
   ```

2. Copiá `.env.example` como `.env` y completá los valores. Los de Firebase están en *Configuración del proyecto › General › Tus apps*.

   ```bash
   cp .env.example .env
   ```

   > El archivo `.env` está en `.gitignore`: **nunca lo subas al repositorio.**

3. Levantá el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   La app queda en http://localhost:5173/talentotechreact/

### Cargar datos de ejemplo (opcional)

- `npm run seed` carga los productos y el equipo de `scripts/data/` si las colecciones están vacías. Como escribe sin iniciar sesión, solo funciona mientras Firestore está en **modo de prueba**, antes de publicar las reglas.
- `npm run cargar-productos` agrega el catálogo de `scripts/data/productos-extra.json` (11 placas NVIDIA, AMD e Intel) con las reglas ya publicadas. Pide el email y la contraseña de un administrador; la contraseña se escribe oculta y no se guarda. Si un producto con el mismo nombre ya existe, lo saltea. Las fotos son de Wikimedia Commons: ver [créditos](scripts/data/creditos-imagenes.md).

### Crear un administrador

1. Registrate desde la app (`/registro`).
2. En la consola de Firebase, copiá tu UID desde *Authentication › Users*.
3. En Firestore, creá el documento `usuarios/<tu UID>` con el campo `rol` (string) = `admin`.
4. Cerrá sesión y volvé a entrar: van a aparecer **Gestión** y **Cupones** en el menú.

## Estructura de Firestore

| Colección | Campos | Quién puede leer / escribir |
| --- | --- | --- |
| `productos` | `nombre`, `categoria`, `precio` (number), `stock` (int), `imagen` (URL) | Lectura pública · escritura solo admin |
| `equipo` | `nombre`, `rol`, `email`, `linkedinURL`, `fotoURL` | Lectura pública · escritura solo admin |
| `cupones` | `codigo`, `descuento` (int de 1 a 100) | Solo admin |
| `usuarios` | `rol` (`"admin"`) | Cada usuario lee el suyo · nadie escribe desde la app |

Las reglas están en [`firestore.rules`](firestore.rules): copialas en *Firestore › Reglas* y publicalas. Además de los permisos, validan el formato de cada producto y cupón. Para comprobar que un visitante sin sesión no pueda escribir:

```bash
npm run check-rules
```

## Seguridad

- Las credenciales viven solo en `.env` (local) y en los *secrets* del repositorio (deploy). No hay claves en el código ni en el historial de git.
- La configuración web de Firebase es pública por diseño: lo que protege los datos son las **reglas de Firestore**, no esconder la `apiKey`.
- Toda variable `VITE_*` termina dentro del JavaScript publicado. Eso incluye la clave de ImgBB: cualquiera que inspeccione el sitio podría verla. Para un proyecto real convendría subir las imágenes desde un backend (por ejemplo, una Cloud Function).

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build localmente para probarlo |
| `npm run lint` | Revisa el código con ESLint |
| `npm run seed` | Carga datos de ejemplo (solo en modo de prueba) |
| `npm run cargar-productos` | Agrega productos iniciando sesión como admin |
| `npm run check-rules` | Verifica las reglas de seguridad sin sesión |

## Deploy en GitHub Pages

Cada `git push` a `main` dispara [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que instala, compila y publica en GitHub Pages.

Antes del primer deploy:

1. En *Settings › Secrets and variables › Actions* cargá como **secrets** las mismas 7 variables de `.env.example`, con los mismos nombres.
2. En *Settings › Pages*, elegí **GitHub Actions** como fuente.
3. En Firebase, en *Authentication › Settings › Authorized domains*, agregá `alekeyy.github.io`. Es obligatorio si más adelante sumás login con Google u otro proveedor, y conviene tenerlo de entrada.

**Rutas al recargar:** GitHub Pages no sabe que es una SPA, así que el workflow copia `index.html` como `404.html`. Así `/producto/:id` funciona aunque recargues la página. Es lo mismo que resuelve el archivo `_redirects` en Netlify.

## Navegadores compatibles

Versiones actuales de Chrome, Edge, Firefox y Safari (2023 en adelante). Los estilos usan `color-mix()`, que los navegadores más viejos no soportan.
