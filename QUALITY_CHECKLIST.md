# ✅ CHECKLIST DE CALIDAD Y PRODUCCIÓN

Usa este checklist para asegurar que todo funciona antes de subir a GitHub.

---

## 🔍 Verificación Local

### Paso 1: Servidor Local
```powershell
cd "c:\Users\Usuario\Desktop\pagina web entrada pacozom\pagina principal"
python -m http.server 8000
```

Abre: **http://localhost:8000**

### Paso 2: Verifica Cada Sección

#### Header & Navegación
- [ ] Logo Pacozom visible izquierda y derecha
- [ ] Título "Pacozom" centrado con tagline amarillo
- [ ] Menú horizontal con items principales
- [ ] Submenús se despliegan en hover (desktop)
- [ ] Menú colapsable en móvil

#### Hero Section
- [ ] Título grande amarillo: "Vende más online con Pacozom"
- [ ] Párrafo descriptivo visible
- [ ] 3 botones CTA: amarillo-azul-amarillo
- [ ] Botones con hover (elevación + brillo)
- [ ] "Consulta gratuita..." nota pequeña abajo

#### Video Section
- [ ] Video reproduce sin problemas
- [ ] Poster imagen visible antes de play
- [ ] Audio + video sincronizados

#### About / Servicios
- [ ] Título: "¿A quién ayudo? / ¿Qué ofrezco?"
- [ ] 4 items con emojis (🛒 📱 🎯 🎓)
- [ ] **Hover en items:** fondo amarillo + tooltip aparece
- [ ] Título: "Contenido de valor"
- [ ] 4 items con emojis (💡 🛠 📈 🧠)
- [ ] 3 botones CTA mismo estilo que hero

#### Carrusel Principal
- [ ] **8 slides visibles** (carrusel 1-3, 11-15)
- [ ] **Captions actualizados:** no dice "Contenido y estrategia 14", sino "Automatización..."
- [ ] Botones prev/next (< >) funcionales
- [ ] Bullets de paginación clickeables
- [ ] Autoplay: slides cambian cada 4.5s
- [ ] **Hover:** zoom suave en imagen + cursor "zoom-in"
- [ ] **Click en imagen:** abre lightbox
- [ ] **Lightbox funciona:**
  - [ ] Imagen ampliada visible
  - [ ] Caption mostrado abajo
  - [ ] Botón × (cerrar) arriba derecha
  - [ ] Flechas (‹ ›) izquierda y derecha
  - [ ] Click flechas → navega a siguiente/anterior
  - [ ] Teclas ← → funcionan
  - [ ] Tecla Esc cierra
  - [ ] Click en fondo oscuro cierra
  - [ ] Autoplay carrusel pausa mientras está abierto
- [ ] Cierra lightbox: autoplay reanuda

#### Sección Principal Hero
- [ ] Título: "Vende más online con Pacozom"
- [ ] Párrafo descriptivo
- [ ] 3 botones CTA
- [ ] Nota: "Consulta gratuita de 30 min..."

#### Newsletter
- [ ] Título: "¡Únete a nuestro grupo de Telegram!"
- [ ] Botón "Únete..." visible
- [ ] Click en botón → abre formulario Google

#### Reseñas
- [ ] Título: "Valoraciones de nuestros clientes"
- [ ] 9 imágenes de reviews visibles
- [ ] Carrusel con fade effect
- [ ] Botones prev/next funcionales
- [ ] Bullets de paginación

#### Footer
- [ ] Logo izquierdo y derecho
- [ ] Iconos sociales (FB, IG, YT, TikTok, Pinterest, X, LinkedIn)
- [ ] Links funcionales (click → abre en nueva pestaña)
- [ ] Copyright text visible: "© 2025 Pacozom..."

#### Modal Consulta
- [ ] Click en botón "Solicita una consulta gratis" → abre modal
- [ ] Campos: Nombre, Email, Web (opcional), Objetivo
- [ ] Botón "Solicitar consulta" (azul marino)
- [ ] Botón "Cancelar"
- [ ] Click × o cancelar → cierra modal
- [ ] Submit → abre WhatsApp con mensaje preformateado
- [ ] Número correcto: +34632367168

---

## 📱 Responsive (Móvil & Tablet)

### Tablet (768px)
- [ ] Menú sigue funcionando
- [ ] Carrusel se adapta
- [ ] Lightbox se ve bien
- [ ] Tooltips posicionados correctamente
- [ ] Botones clickeables

### Móvil (360px)
- [ ] Menú colapsable/responsive
- [ ] Carrusel se adapta (imagen más pequeña)
- [ ] Lightbox flechas más pequeñas pero funcionales
- [ ] Tooltips aparecen al toque
- [ ] Texto legible (no cortado)
- [ ] Botones con tamaño táctil (>44px)

---

## 🎨 Diseño & Estilo

- [ ] Tipografía: Cinzel en títulos, Poppins en cuerpo
- [ ] Colores: azul marino (#172f3e) y amarillo (#e3d043) coherentes
- [ ] Fuente importada desde Google Fonts (visible en F12 → Network)
- [ ] Botones con hover/focus states
- [ ] Sombras y profundidad visual
- [ ] Espaciado consistente
- [ ] Ningún elemento "cortado" o fuera de pantalla

---

## 🔧 Funcionalidad JavaScript

- [ ] Swiper inicializado (carrusel se mueve)
- [ ] Lightbox abre/cierra
- [ ] Navegación prev/next funciona
- [ ] Teclado (arrows, Esc) funciona
- [ ] Modal de consulta abre/cierra
- [ ] WhatsApp link se abre
- [ ] F12 → Console: sin errores rojos

---

## 📊 Performance & Accesibilidad

- [ ] Página carga en < 3 segundos
- [ ] Sin errores en F12 → Console
- [ ] Sin advertencias de HTTPS (si es local, normal)
- [ ] ARIA labels presentes (F12 → Accessibility)
- [ ] Imágenes tienen alt text
- [ ] Contraste de colores adecuado
- [ ] Navegable con teclado (Tab, Enter, Esc)

---

## 🔗 Links & URLs

- [ ] Home → https://pacozom.wordpress.com/ ✅ funciona
- [ ] Servicios → https://pacozom-sys.github.io/Pagina-web-servicios-nueva/ ✅
- [ ] Wallapop (Electrónica) → https://es.wallapop.com/user/nuriab-470208504 ✅
- [ ] Newsletter → Google Forms ✅
- [ ] WhatsApp → wa.me/34632367168 ✅
- [ ] Email → mailto:pacozom@hotmail.com ✅
- [ ] Redes sociales → Facebook, Instagram, YouTube, TikTok, Pinterest, X, LinkedIn ✅

---

## 📁 Archivos Presentes

- [ ] `index.html` — página principal
- [ ] `css/style.css` — estilos compilados
- [ ] `js/script.js` — lógica interactiva
- [ ] `/images/carrusel1.png` a `carrusel3.png` — slides originales
- [ ] `/images/carrrusel 11.png` a `carrrusel 15.png` — slides adicionales (nota: con espacio en el nombre)
- [ ] `/images/x.png` — icono X
- [ ] `/video/creo que la buena de servicios digitales .mp4` — video principal
- [ ] `/reseñas wallapop/1.png` a `9.png` — reviews
- [ ] `README.md` — documentación
- [ ] `CHANGELOG.md` — historial de cambios
- [ ] `DEPLOYMENT.md` — guía deploy GitHub
- [ ] `backup/style.css.bak` — copia de seguridad CSS

---

## 🐛 Posibles Problemas & Soluciones

### Problema: Video no muestra imagen
**Solución:** Recodifica con FFmpeg a H.264

### Problema: Imágenes no cargan
**Solución:** Verifica rutas relativas en `index.html`

### Problema: Lightbox no abre
**Solución:** Abre F12, revisa Console por errores

### Problema: Botones CTA no funcionan
**Solución:** Verifica URLs en href attributes

### Problema: Menú no responde en móvil
**Solución:** Viewport meta tag presente en HEAD

---

## 📋 Antes de GitHub

- [ ] Pruebas locales completadas (http://localhost:8000)
- [ ] Todos los archivos presentes y funcionando
- [ ] Sin errores en consola
- [ ] Responsive verificado en múltiples tamaños
- [ ] Links externos verificados
- [ ] `.gitignore` creado (opcional)
- [ ] README.md actualizado
- [ ] CHANGELOG.md creado

---

## 🚀 Deploy a GitHub

```powershell
# Navegar a carpeta
cd "c:\Users\Usuario\Desktop\pagina web entrada pacozom\pagina principal"

# Inicializar git
git init

# Añadir archivos
git add .

# Primer commit
git commit -m "Initial commit: Pacozom v2.0 - Rediseño profesional"

# Conectar remoto (reemplaza USERNAME)
git remote add origin https://github.com/USERNAME/pagina-pacozom.git

# Push a GitHub
git branch -M main
git push -u origin main

# Habilitar GitHub Pages
# Settings → Pages → Source: main / (root) → Save
# Esperar 2-5 minutos
# URL: https://USERNAME.github.io/pagina-pacozom/
```

---

## ✅ Post-Deploy

- [ ] URL pública accesible
- [ ] Página carga correctamente
- [ ] Todas las funcionalidades funcionan
- [ ] Imágenes cargan (no 404)
- [ ] Links funcionales
- [ ] Responsive en móvil

---

## 🎉 ¡LISTO PARA PRODUCCIÓN!

Si todas las casillas están marcadas ✅, tu página Pacozom está lista.

**Última actualización:** 15 de noviembre de 2025
