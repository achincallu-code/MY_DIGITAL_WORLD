# MY DIGITAL WORLD
Portafolio web responsive en HTML, CSS y JavaScript puro.

## Estructura
- `index.html`: contenido y secciones principales.
- `css/styles.css`: identidad visual, pantalla de carga, tarjetas glass, botones flotantes, diseño adaptable y animaciones.
- `js/projects.js`: catálogo de proyectos publicados y sus enlaces; ACTIVATE + CHIMAL se añade en vistas compactas como proyecto en desarrollo.
- `js/main.js`: buscador, filtros, navegación móvil, vista previa y botón flotante para volver al inicio.
- `assets/galaxy-mobile.png` y `assets/galaxy-wide.png`: fondos galácticos para celulares y para tablets/computadoras.
- `assets/profile-avatar.png`: imagen de perfil utilizada como icono de marca y favicon.
- `assets/project-cards/mobile/`: recortes cuadrados del PDF usados solo en el catálogo móvil; las imágenes de escritorio permanecen sin cambios.

En pantallas de hasta 900 px, el catálogo presenta las 14 tarjetas del PDF en páginas deslizables de tres columnas (nueve proyectos por página), con gestos táctiles y controles anterior/siguiente. En escritorio se conserva la cuadrícula original de 13 proyectos publicados y la tarjeta de ACTIVATE + CHIMAL por separado.

## Personalización antes de publicar
1. El perfil ya muestra **AXEL FIERROS**; puedes cambiarlo en `index.html` si lo necesitas.
2. Sustituye `TU_CORREO@EJEMPLO.COM` por el correo que quieras mostrar.
3. Si tienes una URL pública de ACTIVATE + CHIMAL, puedes añadirla al catálogo de `js/projects.js`.
4. Abre `index.html` localmente para probar.

## Publicar en GitHub y Render
El sitio es estático: no necesita instalar dependencias ni ejecutar un proceso de compilación. `render.yaml` configura Render para publicar la carpeta raíz.

1. Crea un repositorio vacío en GitHub y, desde esta carpeta, sube el proyecto:

   ```sh
   git add .
   git commit -m "Preparar portafolio para publicar"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

2. En Render, crea un **Blueprint** y conecta ese repositorio. Render leerá `render.yaml` y configurará el sitio estático automáticamente.
3. Si prefieres crear el sitio estático manualmente, usa la raíz del repositorio como **Publish Directory** y deja vacío **Build Command**.

Antes de publicar, completa tu nombre, correo y cualquier enlace pendiente de la sección anterior.

## Nota sobre vistas previas
La vista previa usa un iframe. Algunos sitios pueden bloquear la incrustación por sus políticas de seguridad; en ese caso, el botón **Visitar sitio** abre el proyecto directamente en otra pestaña.
