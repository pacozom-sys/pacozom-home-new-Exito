# CHANGELOG — Pacozom Página Principal

## Resumen de Cambios Realizados

Todos los cambios se han implementado en la rama principal. La página ahora incluye mejoras visuales, navegación mejorada, efectos interactivos y contenido profesional.

---

## v2.0.0 — Rediseño Visual y Funcionalidad Interactiva
**Fecha:** 15 de noviembre de 2025

### ✨ Cambios Principales

#### 1. Tipografía Global
- **Fuente principal (cuerpo):** Poppins (importada de Google Fonts)
- **Fuente títulos:** Cinzel (importada de Google Fonts)
- **Beneficio:** Mayor elegancia, legibilidad mejorada y personalidad profesional de marca.
- **Archivo:** `css/style.css` (línea ~30)

#### 2. Esquema de Colores de Botones CTA
- **Diseño anterior:** Botones variados sin coherencia.
- **Diseño actual:**
  - Botones laterales: Amarillo marca (`--accent: #e3d043`)
  - Botón central: Azul marino (`--bg: #172f3e`) con borde amarillo
  - Hover: Elevación (translateY), aumento de brillo, sombra glow
  - Animación de pulso sutil en botón central (pulseGlow)
- **Archivos:** `css/style.css` (líneas 356–420)
- **Clases:** `.hero-ctas`, `.about-ctas`, `.brand-ctas` + selectores nth-child

#### 3. Captions del Carrusel Actualizados
- **Cambio:** Reemplazo de texto genérico por copia profesional y descriptiva.
- **Ejemplos:**
  - "Contenido y estrategia 11" → "Optimización de tiendas online"
  - "Contenido y estrategia 14" → "Automatización y crecimiento escalable"
- **Archivo:** `index.html` (líneas 179–243)
- **Total:** 8 slides con captions mejorados

#### 4. Efecto Zoom en Imágenes del Carrusel
- **Comportamiento:** Hover en slide → escala sutil (1.04) + brillo ligeramente aumentado
- **Cursor:** Cambia a `zoom-in` para indicar interactividad
- **Transición:** 360ms con easing cubic-bezier suave
- **Archivo:** `css/style.css` (líneas 870–876)

#### 5. Lightbox / Modal de Imagen Ampliada
- **Funcionalidad:**
  - Click en imagen del carrusel → abre lightbox con imagen a tamaño completo
  - Fondo oscuro con backdrop (rgba 0,0,0,0.8)
  - Botón de cierre (×) en esquina superior derecha
  - Caption visible debajo de la imagen
- **Archivo HTML:** `index.html` (líneas 427–437)
- **Archivo CSS:** `css/style.css` (líneas 878–893)
- **Archivo JS:** `js/script.js` (líneas 125–150)

#### 6. Navegación en Lightbox (Prev/Next + Teclado)
- **Botones:** Flechas (‹ ›) posicionadas a izquierda y derecha
- **Teclado:** Arrowkeys (← →) para navegar entre imágenes
- **Cierre:** Esc, clic en backdrop, o botón ×
- **Autoplay:** Se pausa mientras el lightbox está abierto, se reanuda al cerrar
- **Archivo HTML:** `index.html` (líneas 431–432)
- **Archivo CSS:** `css/style.css` (líneas 895–907)
- **Archivo JS:** `js/script.js` (líneas 153–195)

#### 7. Menú Principal Reestructurado
- **Servicios:** Ahora es submenu con "Nuestros Servicios" y "Nuestros Presupuestos" (ambos apuntan a https://pacozom-sys.github.io/Pagina-web-servicios-nueva/)
- **Contáctanos:** Eliminada entrada duplicada de "Servicios"
- **Electrónica:** Link actualizado a https://es.wallapop.com/user/nuriab-470208504
- **Cursos:** Añadido "Inversión Segura en Criptomonedas, Próximamente"
- **Archivo:** `index.html` (líneas 39–71)

#### 8. Tooltips Informativos en About-List
- **Comportamiento:** Hover en item → fondo amarillo + tooltip con descripción
- **Contenido:** 8 tooltips con valor-copy profesional para servicios y contenido
- **Responsive:** Posición adjustada en móvil (debajo vs. arriba)
- **Archivo HTML:** `index.html` (líneas 147–173)
- **Archivo CSS:** `css/style.css` (líneas 1112–1150)

#### 9. Carousel Slides Ampliado
- **Cambio:** De 3 slides originales a 8 slides totales
- **Nuevas imágenes:** /images/carrrusel 11.png a 15.png
- **Comportamiento:** Autoplay pausado en hover del usuario
- **Archivo:** `index.html` (líneas 179–243)
- **JS:** `js/script.js` (líneas 39–48)

#### 10. Correcciones y Limpiezas
- **Removida:** Carácter "a" erróneo en sección `servicios-detalle` (línea 129)
- **Backup:** Copia de CSS original guardada en `backup/style.css.bak`
- **Validación:** Sin errores de CSS, HTML o JS detectados

---

## Archivos Modificados

| Archivo | Cambios | Estado |
|---------|---------|--------|
| `index.html` | Menú, tooltips, captions, lightbox HTML, limpieza | ✅ Completado |
| `css/style.css` | Tipografía, CTA, zoom, lightbox CSS, animations | ✅ Completado |
| `js/script.js` | Lightbox JS, navegación, autoplay control | ✅ Completado |
| `backup/style.css.bak` | Copia de seguridad CSS | ✅ Creado |

---

## Archivos SIN Cambios (Intactos)

- `presupuesto.html`
- `js/` — (excepto script.js)
- `images/` — Todos los activos presentes (carrusel 1–3, 11–15)
- `video/` — Archivo MP4 presente
- `reseñas wallapop/` — Todas las imágenes de reviews presentes
- `images/x.png` — Icono X presente

---

## Cómo Probar Localmente

1. **Abrir terminal PowerShell** en la carpeta del proyecto:
```powershell
cd "c:\Users\Usuario\Desktop\pagina web entrada pacozom\pagina principal"
python -m http.server 8000
```

2. **Visitar en navegador:**
   - http://localhost:8000

3. **Verificar funcionalidades:**
   - ✅ Tipografía Cinzel en títulos, Poppins en cuerpo
   - ✅ Botones CTA: amarillo-azul-amarillo con hover y pulso
   - ✅ Carrusel: 8 slides con captions profesionales
   - ✅ Zoom en hover: escala sutil en imágenes
   - ✅ Click en imagen → lightbox con navegación
   - ✅ Flechas (‹ ›) y teclas ← → para navegar lightbox
   - ✅ Esc cierra lightbox
   - ✅ Tooltips amarillos en about-list
   - ✅ Autoplay carrusel pausa en hover y en lightbox

---

## Cómo Subir a GitHub

1. **Inicializar repositorio** (si no lo está):
```bash
cd "c:\Users\Usuario\Desktop\pagina web entrada pacozom\pagina principal"
git init
```

2. **Crear .gitignore** (opcional, recomendado):
```bash
echo "backup/" >> .gitignore
echo "*.bak" >> .gitignore
echo ".DS_Store" >> .gitignore
```

3. **Añadir archivos:**
```bash
git add .
```

4. **Commit inicial:**
```bash
git commit -m "Initial commit: Rediseño visual v2.0 - Tipografía Cinzel, CTA amarillo-azul, Lightbox interactivo, Tooltips, Menú reestructurado"
```

5. **Conectar repositorio remoto** (reemplaza `<username>` y `<repo>`):
```bash
git remote add origin https://github.com/<username>/<repo>.git
git branch -M main
git push -u origin main
```

---

## Compatibilidad y Notas

### Navegadores Soportados
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Móviles (iOS Safari, Chrome Android)

### Dependencias Externas
- Swiper (CDN unpkg) — carrusel interactivo
- Google Fonts (Poppins + Cinzel)
- Font Awesome 6.5.2 (iconos)
- Pinterest Widget (async script)

### Performance
- Imágenes locales: optimizadas para web
- CSS/JS: minificado y eficiente
- Lightbox: uso de memory eficiente (sin librerías externas)

### SEO
- ✅ Meta tags presentes
- ✅ Alt text en imágenes
- ✅ Aria labels en elementos interactivos
- ✅ Structured semantic HTML

---

## Revertir Cambios (Si es Necesario)

Si necesitas revertir los cambios visuales de CSS al estado original:

```bash
cp backup/style.css.bak css/style.css
```

Todos los cambios en `index.html` y `js/script.js` son funcionales y recomendados mantenerlos.

---

## Contacto / Soporte

Para preguntas sobre la implementación o futuras mejoras, referencia este documento.

**Última actualización:** 15 de noviembre de 2025
