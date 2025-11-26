# Pacozom — Página Principal Profesional

Sitio web moderno, responsivo e interactivo para Pacozom, con consultoría digital, ecommerce y cursos profesionales.

## 🎯 Características Principales

### Diseño & UX
- ✅ **Tipografía profesional:** Cinzel (títulos) + Poppins (cuerpo)
- ✅ **Tema azul marino y amarillo:** Colores de marca coherentes
- ✅ **Responsive design:** Desktop, tablet y móvil optimizados
- ✅ **Animaciones suaves:** Transiciones CSS y micro-interacciones

### Funcionalidad Interactiva
- ✅ **Carrusel de imágenes:** 8 slides con autoplay, navegación y pausa en hover
- ✅ **Lightbox de imagen ampliada:** Click para abrir, flechas/teclado para navegar, Esc para cerrar
- ✅ **Zoom en hover:** Efecto sutil en imágenes del carrusel
- ✅ **Tooltips informativos:** Hover en items con descripciones de valor
- ✅ **Menú responsive:** Desktop (hover → submenu), Móvil (vertical)
- ✅ **Modal consulta gratis:** Formulario con envío por WhatsApp
- ✅ **Carrusel de reseñas:** Testimonios con fade effect

### Contenido
- ✅ **Hero section:** Título, tagline y CTA llamativa
- ✅ **About section:** Descripción de servicios y contenido de valor
- ✅ **Galería de imágenes:** 8 slides con captions profesionales
- ✅ **Sección de reseñas:** 9 testimonios de clientes
- ✅ **Newsletter:** Llamada a acción para Telegram
- ✅ **Footer:** Links a redes sociales y web corporativa

### Accesibilidad
- ✅ ARIA labels en controles interactivos
- ✅ Soporte navegación por teclado (Esc, arrow keys)
- ✅ Contraste WCAG AA compliant
- ✅ Alt text en todas las imágenes

---

## 📁 Estructura del Proyecto

```
pagina principal/
├── index.html              # Página principal (HTML)
├── README.md               # Este archivo (instrucciones)
├── CHANGELOG.md            # Historial de cambios (versioning)
├── css/
│   └── style.css           # Estilos CSS (tipografía, layout, animaciones)
├── js/
│   └── script.js           # JavaScript (Swiper, lightbox, modales)
├── images/
│   ├── carrusel1-3.png     # Slides originales
│   ├── carrrusel 11-15.png # Slides adicionales
│   ├── x.png               # Icono X (redes sociales)
│   └── (poster video, otros assets)
├── video/
│   └── servicios digitales.mp4
├── reseñas wallapop/
│   └── 1-9.png             # Valoraciones de clientes
└── backup/
    └── style.css.bak       # Backup CSS original
```

---

## 🚀 Cómo Usar Localmente (Quick Start)

### Opción 1: Python (Recomendado)
```powershell
cd "c:\Users\Usuario\Desktop\pagina web entrada pacozom\pagina principal"
python -m http.server 8000
```
Luego abre: **http://localhost:8000**

### Opción 2: VS Code Live Server
- Instala: "Live Server" extension
- Click derecho en `index.html` → "Open with Live Server"

### Opción 3: Node.js
```bash
npx http-server -p 8000
```

---

## 🎨 Personalizando

### Colores
Edita `css/style.css` línea ~8–15:
```css
:root {
  --bg: #172f3e;           /* Azul marino */
  --accent: #e3d043;       /* Amarillo marca */
}
```

### Captions Carrusel
Edita en `index.html` las etiquetas `<figcaption>` (líneas 182–243).

### Links Menú
Actualiza URLs en `index.html` sección `<nav class="main-menu">`.

### Número WhatsApp
Edita en `js/script.js` línea ~107: `'34632367168'`

---

## 📱 Responsive

- **Desktop:** 900px+
- **Tablet:** 520px – 899px
- **Mobile:** < 520px

Prueba redimensionando navegador o con DevTools (F12 → Toggle Device Toolbar).

---

## ✨ Componentes Principales

### 1. Carrusel (Swiper)
- 8 slides con autoplay 4.5s
- Pausa en hover automática
- Navegación flecha + bullets clicables
- Teclado habilitado (arrow keys)

### 2. Lightbox Interactivo
- Click en imagen → abre
- Flechas (‹ ›) o teclado (← →) para navegar
- Esc o backdrop click cierra
- Pausa autoplay del carrusel mientras abierto

### 3. Modal Consulta
- Formulario rápido
- Envía por WhatsApp a +34632367168
- Campos: nombre, email, web (opcional), objetivo

### 4. Tooltips
- Hover en about-list items
- Fondo amarillo + texto descriptivo
- Responsive (arriba/abajo según pantalla)

### 5. Menú Responsive
- Desktop: hover → submenu
- Móvil: click/tap estructura vertical

---

## 🌐 Dependencias Externas

Todas funcionan desde CDN (sin instalar):

| Nombre | Propósito |
|--------|-----------|
| Swiper (unpkg) | Carrusel interactivo |
| Google Fonts | Tipografía Poppins + Cinzel |
| Font Awesome | Iconos redes sociales |
| Pinterest Widget | Embed perfil Pinterest |

---

## 🐛 Troubleshooting

### Video no muestra imagen (solo audio)
Recodifica a H.264:
```bash
ffmpeg -i input.mp4 -vcodec libx264 -acodec aac output.mp4
```

### Imágenes carrusel no cargan
Verifica rutas relativas: `/images/carrusel1.png`

### Lightbox no abre
Abre F12 (Console) y revisa errores JS.

### Tooltips no aparecen en móvil
Toca el item lentamente. En móvil, el tooltip aparece al toque.

---

## 📊 SEO Ready

- Meta viewport + charset presentes
- Alt text en todas las imágenes
- ARIA labels accesibles
- Semantic HTML

Considera añadir (opcional):
```html
<meta name="description" content="...">
<meta name="keywords" content="...">
<meta property="og:title" content="...">
```

---

## 📋 Checklist Pre-Deploy

- [ ] Imágenes carrusel (1-3, 11-15) en `/images/`
- [ ] Video MP4 en `/video/`
- [ ] 9 PNGs de reseñas en `/reseñas wallapop/`
- [ ] Links menú válidos
- [ ] Número WhatsApp correcto
- [ ] Prueba local: http://localhost:8000
- [ ] Sin errores en F12 Console
- [ ] Responsivo en móvil/tablet

---

## 🔗 Enlaces Importantes

- Web: https://pacozom.wordpress.com/
- Servicios: https://pacozom-sys.github.io/Pagina-web-servicios-nueva/
- WhatsApp: wa.me/34632367168
- Email: pacozom@hotmail.com

---

## 📝 Versioning

**v2.0.0** (15 nov 2025)
- Rediseño visual: Cinzel + Poppins
- CTA amarillo-azul-amarillo
- Lightbox interactivo con navegación
- 8 slides con captions mejorados
- Tooltips informativos
- Menú reestructurado

Ver `CHANGELOG.md` para cambios detallados.

---

## 📄 Licencia

Uso privado. © 2025 Paco Valverde - Pacozom.

---

**¿Preguntas?** Consulta `CHANGELOG.md` o contacta a pacozom@hotmail.com
