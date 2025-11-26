# 🚀 Guía Completa de Despliegue — Pacozom

**Instrucciones paso a paso para subir tu sitio a GitHub Pages o Netlify.**

---

## 🎯 Opción 1: GitHub Pages (Gratis, Sencillo)

### Requisitos
- Cuenta en [github.com](https://github.com)
- Git instalado en tu computadora
- El repositorio debe ser **público**

### Pasos Rápidos

#### 1. Inicializar Git Localmente
Abre PowerShell en tu carpeta del proyecto:

```powershell
cd "C:\Users\pacoz\Desktop\pagina blog\pagina blog"
git init
git add .
git commit -m "Initial commit: Pacozom sitio multipage"
```

#### 2. Crear Repositorio en GitHub
1. Ve a [github.com/new](https://github.com/new)
2. **Repository name**: `pacozom-sitio`
3. **Visibility**: **Public** ✅
4. **NO marques** "Initialize this repository"
5. Click **"Create repository"**

#### 3. Conectar y Hacer Push
En PowerShell:

```powershell
git remote add origin https://github.com/tu-usuario/pacozom-sitio.git
git branch -M main
git push -u origin main
```

Reemplaza `tu-usuario` por tu usuario de GitHub.

#### 4. Habilitar GitHub Pages
1. Ve a tu repositorio en GitHub.
2. **Settings** → **Pages** (menú izquierdo)
3. **Source**: **main** branch
4. **Folder**: **/ (root)**
5. **Save**

Tu URL será: `https://tu-usuario.github.io/pacozom-sitio/`

#### 5. Validar
- Espera 1–2 minutos.
- Abre tu URL.
- ¡Listo! ✅

---

## 🎨 Opción 2: Netlify (Recomendado)

Más rápido, mejor UX, soporte para custom domains.

### Pasos Rápidos

#### 1. Registrarse en Netlify
1. Ve a [netlify.com](https://netlify.com)
2. **Sign up** → **GitHub**
3. Autoriza acceso a tus repositorios

#### 2. Crear Sitio
1. **New site from Git**
2. Selecciona tu repositorio `pacozom-sitio`
3. **Deploy site**

Tu URL será: `https://pacozom-sitio.netlify.app`

#### 3. Actualizaciones Automáticas
Cada `git push` redeploya automáticamente.

---

## 🔧 Troubleshooting

| Problema | Solución |
|----------|----------|
| **404 Not Found** | Verifica que `main` branch esté seleccionado en Settings → Pages |
| **Imágenes no cargan** | Usa rutas relativas: `images/...` NO `/images/...` |
| **Deploy falla** | Revisa los logs en Netlify o GitHub Actions |

---

## 📞 Soporte

- GitHub: https://docs.github.com/en/pages
- Netlify: https://docs.netlify.com/
- Pacozom: pacozom@hotmail.com

---

**¡Tu sitio está listo para el mundo! 🎉**

---

## Paso 1: Verificar que Git está Instalado

Abre PowerShell y ejecuta:

```powershell
git --version
```

Si no está instalado, descarga desde: https://git-scm.com/

---

## Paso 2: Configurar Git (Primera Vez)

```powershell
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

---

## Paso 3: Navegar a la Carpeta del Proyecto

```powershell
cd "c:\Users\Usuario\Desktop\pagina web entrada pacozom\pagina principal"
```

---

## Paso 4: Inicializar Repositorio Git Local

```powershell
git init
```

---

## Paso 5: Crear .gitignore (Opcional pero Recomendado)

Crea un archivo `.gitignore` para excluir archivos innecesarios:

```powershell
Add-Content -Path ".gitignore" -Value @"
backup/
*.bak
.DS_Store
node_modules/
.vscode/settings.json
"@
```

---

## Paso 6: Añadir Todos los Archivos al Stage

```powershell
git add .
```

---

## Paso 7: Crear Primer Commit

```powershell
git commit -m "Initial commit: Pacozom v2.0 - Rediseño visual profesional con Lightbox interactivo"
```

---

## Paso 8: Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. **Repository name:** `pagina-pacozom` (o el que prefieras)
3. **Description:** "Página principal Pacozom - Consultoría digital, ecommerce y cursos"
4. **Public** (para acceso público)
5. **No marques** "Add README.md" o "Add .gitignore" (ya los tenemos locales)
6. Haz clic en **"Create repository"**

---

## Paso 9: Conectar Repositorio Remoto

Copia el comando que GitHub te muestra (o usa este):

```powershell
git remote add origin https://github.com/TU_USERNAME/pagina-pacozom.git
```

Reemplaza `TU_USERNAME` con tu usuario de GitHub.

---

## Paso 10: Enviar Cambios (Push)

```powershell
git branch -M main
git push -u origin main
```

Esto subirá todos los archivos a GitHub.

---

## Paso 11: Publicar con GitHub Pages (Opcional pero Recomendado)

Si quieres que la página sea accesible desde una URL pública:

1. Ve a tu repositorio en GitHub: `https://github.com/TU_USERNAME/pagina-pacozom`
2. Haz clic en **"Settings"** (engranaje superior derecho)
3. Baja a **"Pages"** (izquierda)
4. En **"Source"**, selecciona **"Deploy from a branch"**
5. En **"Branch"**, elige **"main"** y carpeta **"/ (root)"**
6. Haz clic en **"Save"**

**Espera ~2 minutos.** Tu página estará en vivo en:

```
https://TU_USERNAME.github.io/pagina-pacozom/
```

---

## Paso 12: Verificar en Vivo

- Abre: `https://TU_USERNAME.github.io/pagina-pacozom/`
- Prueba todas las funcionalidades:
  - ✅ Carrusel con 8 slides
  - ✅ Lightbox (click en imagen)
  - ✅ Navegación flechas y teclado
  - ✅ Tooltips en about-list
  - ✅ Menú responsive
  - ✅ Modal de consulta
  - ✅ Todos los links funcionales

---

## ✅ Actualizar Cambios Futuros

Cuando hagas cambios locales:

```powershell
git add .
git commit -m "Descripción del cambio"
git push origin main
```

El sitio en GitHub Pages se actualizará automáticamente en ~1 minuto.

---

## 🔧 Troubleshooting

### ¿GitHub Pages no muestra la página?
1. Ve a Settings → Pages
2. Verifica que el branch sea "main"
3. Espera 2-5 minutos
4. Borra caché: Ctrl+Shift+R en navegador

### ¿Los estilos no cargan?
Asegúrate que las rutas en `index.html` sean relativas:
- ✅ Correcto: `href="css/style.css"`
- ❌ Incorrecto: `href="/css/style.css"`

### ¿Las imágenes no se ven?
Verifica que todas estén en `/images/` con nombres exactos.

---

## 📋 Checklist Final

- [ ] Repositorio local inicializado con `git init`
- [ ] Repositorio remoto creado en GitHub
- [ ] Primer push completado (`git push origin main`)
- [ ] GitHub Pages habilitado
- [ ] URL pública accesible (https://username.github.io/pagina-pacozom/)
- [ ] Página carga sin errores
- [ ] Todas las funcionalidades funcionan
- [ ] Links internos y externos funcionan
- [ ] Responsive (móvil, tablet, desktop)

---

## 🎯 Alternativas: Otros Hostings Gratuitos

Si prefieres otro hosting:

### Netlify (Recomendado)
1. Ve a https://netlify.com
2. Conecta tu repo GitHub
3. Deploy automático en: `https://tu-nombre.netlify.app`

### Vercel
1. Ve a https://vercel.com
2. Importa repositorio
3. Deploy automático

### Render
1. Ve a https://render.com
2. Crea Static Site
3. Conecta GitHub repo

---

## 📞 Soporte

Si tienes problemas:
1. Revisa la consola: F12 → Console
2. Verifica conexión a internet
3. Intenta en navegador diferente
4. Limpia caché del navegador

---

## 📝 Documentación Útil

- Git docs: https://git-scm.com/doc
- GitHub Pages: https://pages.github.com/
- Markdown syntax: https://guides.github.com/features/mastering-markdown/

---

**¡Listo! Tu página Pacozom está en línea y lista para producción.** 🎉

Última actualización: 15 de noviembre de 2025
