# Sri Sri Tattva · Propuesta de rediseño (Home, ficha y carrito)

Mockup navegable de la propuesta para srisritattva.mx, listo para GitHub Pages.

- `index.html`: Home propuesta, adaptable a móvil y escritorio.
- `producto.html`: Ficha de SUDANTA™ Encías Sanas con selector de presentación y pack (precios reales de la tienda) y carrito lateral con barra de envío gratis. Agrega `?carrito=1` a la URL para abrir el carrito directo.

## Publicar en GitHub Pages

1. Crea un repositorio y sube todo el contenido de esta carpeta a la raíz, incluido el archivo `.nojekyll`.
2. Entra a **Settings → Pages**, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`, y guarda.
3. En uno o dos minutos la página queda en `https://<usuario>.github.io/<repositorio>/`.

No necesita compilar nada. Usa Google Fonts (Inter) y algunas imágenes del CDN de Shopify de la tienda; si alguna no carga, se muestra una imagen local de respaldo.

## Datos por confirmar

Los textos con subrayado punteado son provisionales: umbral de envío gratis ($599), tiempos y costo de envío, promedio y número de reseñas, incentivo de newsletter y beneficios de Extra Fresh y Ultra Blanqueadora. El umbral del carrito se cambia en `producto.html` (`window.FREE_SHIP`).
