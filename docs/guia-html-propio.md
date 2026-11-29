# Guía de Implementación de Chatling en un Sitio HTML Propio

> **Proyecto:** Atención al Cliente Automatizada para eCommerce — UIDE (Vinculación con la Sociedad · Grupo 8)  
> **Referencia oficial:** [Chatling Documentation](https://docs.chatling.ai/web-widget/installation/custom-website)

Esta guía en español detalla cómo integrar el chatbot de **Chatling** en cualquier página web desarrollada con **HTML, CSS y JavaScript propios** (como nuestra tienda demo [`index.html`](../index.html) alojada en GitHub Pages). Está basada en la documentación oficial del **Website Widget** y el **Widget SDK** de Chatling.

---

## Paso 1: Obtener tu script desde Chatling

1. Inicia sesión en tu cuenta de [Chatling](https://chatling.ai/).
2. Abre tu chatbot y haz clic en **Deploy** en el menú lateral.
3. Entra en **Website Widget** → **Manage**.
4. Personaliza la apariencia del widget (colores, título, posición, mensaje de bienvenida e idioma) en **Widget Settings**.
5. Copia el código de inserción generado por Chatling:

```html
<script> window.chtlConfig = { chatbotId: "3312913572" } </script>
<script async data-id="3312913572" id="chtl-script" type="text/javascript" src="https://chatling.ai/js/embed.js"></script>
```

> **Importante:** El atributo `async` permite que el script se descargue en paralelo sin bloquear la carga visual de tu página web.

---

## Paso 2: Insertar el código en tu archivo HTML

Abre tu archivo `index.html` (o la plantilla HTML compartida de tu sitio) y pega el código **justo antes de la etiqueta de cierre `</body>`** (también funciona dentro de `<head>`, pero colocarlo antes de `</body>` es una buena práctica para priorizar el contenido de tu tienda).

### Ejemplo mínimo completo (`index.html`)

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mi Tienda Online</title>
</head>
<body>
  <header>
    <h1>Mi Tienda de Calzado</h1>
  </header>

  <main>
    <p>Bienvenido a nuestra tienda. Si tienes dudas, usa el chat en la esquina inferior derecha.</p>
  </main>

  <!-- Integración del Chatbot Chatling -->
  <script> window.chtlConfig = { chatbotId: "3312913572" } </script>
  <script async data-id="3312913572" id="chtl-script" type="text/javascript" src="https://chatling.ai/js/embed.js"></script>
</body>
</html>
```

> Puedes ver una implementación real y completa en el archivo [`index.html`](../index.html) de este repositorio.

---

## Paso 3: Opciones de Configuración con `window.chtlConfig`

Según la documentación oficial del **Widget SDK** de Chatling, el objeto global `window.chtlConfig` debe declararse **antes** de cargar `embed.js` y permite personalizar el comportamiento del widget desde el código HTML:

| Propiedad | Tipo | Valores / Descripción |
| :--- | :--- | :--- |
| `chatbotId` | `string` | Identificador único de tu chatbot en Chatling (ej. `"3312913572"`). |
| `displayType` | `string` | Modo de visualización: `"floating"` (burbuja flotante, por defecto), `"fullscreen"` (pantalla completa) o `"page_inline"` (incrustado dentro del contenido de la página). |
| `chatIconVisible` | `boolean` | `true` (por defecto) muestra el botón flotante; `false` lo oculta si prefieres abrir el chat desde tu propio botón. |
| `language` | `string` | Código ISO 639-1 del idioma del widget (ej. `"es"`, `"en"`, `"fr"`), sobrescribiendo la configuración del panel. |
| `variables` | `object` | Pares clave-valor para pasar contexto al chatbot al iniciar (por ejemplo, nombre o correo de un cliente autenticado). |

### Modos de visualización (`displayType`)

1. **Flotante (`floating` — recomendado para tiendas eCommerce):**  
   Muestra un ícono circular flotante en la esquina de la pantalla que despliega la ventana de chat al hacer clic.
2. **Incrustado en página (`page_inline`):**  
   Coloca el chat directamente dentro de una sección específica de tu página (por ejemplo, una página de *Centro de Ayuda*). En este modo, ubica el fragmento del script exactamente dentro del contenedor HTML donde quieres que aparezca el chat.
3. **Pantalla completa (`fullscreen`):**  
   Expande el chatbot para ocupar toda la pantalla, útil para páginas dedicadas exclusivamente al soporte.

### Ejemplo con configuración extendida

```html
<script>
  window.chtlConfig = {
    chatbotId: "3312913572",
    displayType: "floating",
    chatIconVisible: true,
    language: "es"
  };
</script>
<script async data-id="3312913572" id="chtl-script" type="text/javascript" src="https://chatling.ai/js/embed.js"></script>
```

---

## Paso 4: Controlar el Chatbot desde tu JavaScript (Widget SDK)

Una vez que `embed.js` ha cargado, Chatling expone el objeto `window.Chatling` para interactuar con el widget desde botones propios de tu tienda (tal como hicimos en los botones *"Consultar al asistente"* de nuestra demo):

| Método | Acción |
| :--- | :--- |
| `window.Chatling.open()` | Abre la ventana del chat programáticamente. |
| `window.Chatling.minimize()` | Minimiza la ventana del chat. |
| `window.Chatling.showChatIcon()` | Muestra el ícono flotante del chat si estaba oculto. |
| `window.Chatling.hideChatIcon()` | Oculta el ícono flotante del chat. |
| `window.Chatling.sendMessage(texto)` | Envía un mensaje al asistente de forma programática (compatible con agentes en modo IA). |
| `window.Chatling.destroy()` | Elimina la instancia activa del chatbot de la página. |

### Ejemplo práctico: botón HTML que abre el chatbot

```html
<button id="btn-ayuda" type="button">¿Necesitas ayuda con tu talla?</button>

<script>
  document.getElementById("btn-ayuda").addEventListener("click", () => {
    if (window.Chatling && typeof window.Chatling.open === "function") {
      window.Chatling.open();
    } else {
      alert("El asistente virtual aún se está cargando. Intenta de nuevo en unos segundos.");
    }
  });
</script>
```

---

## Paso 5: Probar en Local y Publicar Gratis en GitHub Pages

### Prueba local

Aunque puedes abrir `index.html` con doble clic, algunos scripts de terceros funcionan mejor al servirse por HTTP. Para probarlo localmente:

```bash
# Desde la carpeta de tu proyecto (requiere Python 3)
python -m http.server 8000
```

Luego ingresa a `http://localhost:8000` en tu navegador.

### Publicación gratuita con GitHub Pages

1. Crea un repositorio en GitHub y sube tus archivos (`index.html`, `assets/`, etc.).
2. Ve a **Settings** → **Pages** en tu repositorio.
3. En **Source**, elige `Deploy from a branch`, selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
4. Espera 1–2 minutos y abre tu enlace público `https://<usuario>.github.io/<repositorio>/`.

---

## Seguridad y Solución de Problemas

- **Dominios permitidos (*Allowed Domains*):** si restringiste qué dominios pueden cargar tu widget desde la sección de seguridad en Chatling, recuerda autorizar tanto tu dominio final (ej. `tuusuario.github.io` o `mitienda.com`) como `localhost` si estás haciendo pruebas.
- **El script no carga en consola:** abre las Herramientas de Desarrollador (`F12` → pestaña *Console* y *Network*) y confirma que `https://chatling.ai/js/embed.js` responda con estado `200 OK` y que ningún bloqueador de anuncios o política CSP (*Content Security Policy*) esté bloqueando `chatling.ai`.
- **Conflictos de superposición (`z-index`):** si tu página tiene barras fijas o modales con un `z-index` muy alto, asegúrate de no cubrir la esquina inferior derecha donde aparece el botón de chat.

---

[Volver al README principal](../README.md) · [Ver Guía para WordPress](./guia-wordpress.md)
