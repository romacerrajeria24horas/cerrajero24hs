# Roma Cerrajería - Landing para hosting

## Archivos
- `index.html`: página principal.
- `styles.css`: estilos.
- `script.js`: medición básica de clics si agregás Google Ads/gtag.
- `assets/img/`: logo y fotos optimizadas.

## Datos cargados
- Marca: Roma Cerrajería
- Teléfono y WhatsApp: 11 7608-2974
- Dirección: Billinghurst 2467, Recoleta
- Cobertura: Recoleta y toda CABA
- Servicios: aperturas de puertas, autos, cambios de cerraduras, puertas blindadas, cajas fuertes y urgencias 24 hs.

## Google Ads
En `index.html`, dentro de `<head>`, dejé un comentario para pegar la etiqueta global de Google Ads.
Los botones tienen `onclick="trackContact(...)"` para poder medir clics cuando gtag esté instalado.

## Subir al hosting
Subí todos los archivos y carpetas del ZIP al directorio raíz del hosting.
El archivo principal debe quedar como `index.html`.
