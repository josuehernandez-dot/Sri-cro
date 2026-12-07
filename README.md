# Auditoría CRO · Sri Sri Tattva (Weecom)

Sitio estático para GitHub Pages con:

- `index.html`: la auditoría (diagnóstico, hallazgos actual vs. propuesta, priorización y plan de medición).
- `propuesta/index.html`: la home propuesta, navegable y responsive (móvil y escritorio). Usa el botón **Ver mejoras** o agrega `?mejoras=1` a la URL para ver las 12 mejoras numeradas.
- `propuesta/producto.html`: la ficha propuesta de SUDANTA™ Encías Sanas, con selector de presentación y pack (precios reales) y el carrito lateral con la barra de envío gratis. `?carrito=1` abre el carrito.
- `img/actual/`: capturas del sitio actual tomadas de la grabación del 7 dic 2026.
- `img/marca/`: imágenes de la marca para los mockups.

## Publicar en GitHub Pages

1. Crea un repositorio (por ejemplo `sri-sri-tattva-cro`) y sube **todo el contenido de esta carpeta** a la raíz, incluido el archivo `.nojekyll`.
2. En el repositorio entra a **Settings → Pages**.
3. En *Build and deployment* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. En uno o dos minutos la página queda en `https://<usuario>.github.io/sri-sri-tattva-cro/`.

No necesita compilar nada. Las únicas dependencias externas son Google Fonts (Inter) y algunas imágenes del CDN de Shopify de la tienda; si alguna no carga, el mockup usa una imagen local de respaldo.

## Datos por confirmar

En los mockups, los textos con **subrayado punteado** son provisionales: umbral de envío gratis ($599), tiempos de entrega, costo de envío, promedio y número de reseñas, incentivo de newsletter, beneficios de Extra Fresh y Ultra Blanqueadora. El umbral se cambia en `propuesta/producto.html` (`window.FREE_SHIP`) y en los textos de las páginas.
