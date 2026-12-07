# Invitación Digital de Graduación — Gala Nocturna

Sitio web interactivo, responsive (*mobile-first*) y 100% frontend diseñado como invitación digital de lujo para fiesta de graduación universitaria.

## Características Principales

- **Pantalla de apertura con sobre interactivo 3D:** animación de apertura con sello de lacre dorado y transición suave hacia la experiencia principal.
- **Portada editorial y fotografía destacada:** marco geométrico dorado, carrera, título y fecha del evento.
- **Mensaje de bienvenida personalizable** y **sección final emotiva** con regreso suave al inicio.
- **Cuenta regresiva dinámica** en tiempo real (días, horas, minutos y segundos) con estado especial al llegar la fecha.
- **Detalles del evento y mapa interactivo de Google Maps** con botones *Cómo llegar* y *Abrir en Google Maps*.
- **Galería editorial opcional** con visor ampliado (*lightbox*) — se oculta automáticamente si `galleryPhotos` queda vacío.
- **Confirmación de asistencia (RSVP) directo a Google Sheets** sin backend ni base de datos, con soporte para múltiples participantes y mensaje sugerido editable.
- **Reproductor de música ambiental persistente** con control de volumen, ecualizador animado y respeto estricto de las políticas de reproducción automática del navegador.
- **Configuración centralizada** en un único archivo (`src/config/eventConfig.ts`).
- **Cupos por invitado 100% frontend (sin backend):** usa `?pases=2` (o `?pases=3&para=Familia+Gomez`) o abre `?organizador=1` para generar enlaces personalizados con un clic.

---

## 1. Cómo ejecutar localmente

### Requisitos previos
- [Node.js](https://nodejs.org/) v18 o superior (incluye `npm`).

### Pasos
```bash
# 1. Ingresar a la carpeta del proyecto
cd graduacion-invitacion

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Abre en tu navegador la URL que muestra la terminal (habitualmente `http://localhost:5173`).

### Compilar para producción
```bash
npm run build
npm run preview
```

---

## 2. Personalización Centralizada

Todo el contenido del evento se edita en un solo archivo:

- **`src/config/eventConfig.ts`**

Desde allí puedes modificar:
- Nombre del graduado/a, monograma, carrera universitaria, título y foto principal.
- Fecha exacta (`dateISO`), horario, nombre del salón, dirección y *dress code*.
- Coordenadas y enlaces de Google Maps.
- Textos de apertura, bienvenida, cuenta regresiva y cierre.
- URL de Google Sheets (`googleSheetsWebAppUrl`), mensaje de confirmación y WhatsApp opcional.
- Fotografías de la galería (`public/images/gallery/...`).
- Pista de música ambiental (`public/audio/...`).

> **Consejo SEO / WhatsApp:** recuerda actualizar también el `<title>` y las etiquetas `og:title`, `og:description` y `og:image` en `index.html` con el nombre real del graduado/a y la URL final del sitio para que la vista previa al compartir el enlace luzca impecable.

---

## 3. Conectar la Confirmación de Asistencia con Google Sheets

No se requiere servidor ni base de datos. La invitación envía los datos directamente a tu planilla mediante **Google Apps Script**:

1. Crea una nueva planilla en [Google Sheets](https://sheets.google.com) (ej. `Graduación - Confirmados`).
2. En el menú superior, abre **Extensiones → Apps Script**.
3. Reemplaza el contenido por el código que se encuentra en `google-apps-script/Code.gs` y guarda (`Ctrl + S`).
4. Haz clic en **Implementar → Nueva implementación**.
   - Selecciona tipo: **Aplicación web**.
   - **Ejecutar como:** *Yo*.
   - **Quién tiene acceso:** *Cualquier persona*.
5. Autoriza los permisos solicitados y copia la **URL de la aplicación web** generada (`https://script.google.com/macros/s/.../exec`).
6. Pega esa URL en `src/config/eventConfig.ts` dentro de `rsvp.googleSheetsWebAppUrl`.

¡Listo! Cada vez que un invitado confirme su asistencia (solo o con acompañantes), cada participante se agregará automáticamente como una nueva fila en tu Google Sheet con fecha/hora, nombre, apellido y mensaje.

---

## 4. Recomendaciones para Publicar en Internet (Gratis y Rápido)

Al ser un sitio estático generado en `dist/`, puedes publicarlo en minutos con HTTPS automático y excelente velocidad:

### Opción A — Vercel (Recomendada)
1. Sube el proyecto a un repositorio en GitHub.
2. Ingresa a [vercel.com](https://vercel.com), elige **Add New Project** e importa el repositorio.
3. Vercel detecta Vite automáticamente (`Build Command: npm run build`, `Output Directory: dist`).
4. Haz clic en **Deploy** y obtendrás un enlace único listo para compartir por WhatsApp.

### Opción B — Netlify (Incluso sin Git)
1. Ejecuta `npm run build` en tu computadora.
2. Ingresa a [app.netlify.com/drop](https://app.netlify.com/drop) y arrastra la carpeta `dist/`.
3. En segundos tendrás la invitación online con certificado SSL.

### Opción C — Cloudflare Pages o GitHub Pages
- **Cloudflare Pages:** conecta el repo, preset *Vite*, comando `npm run build`, salida `dist`.
- **Dominio personalizado:** cualquiera de estas plataformas permite conectar un dominio propio (ej. `graduacionvalentina.com`) sin costo adicional de hosting.
