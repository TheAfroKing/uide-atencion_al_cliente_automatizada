# Guía de Implementación de Chatling en WordPress

> **Proyecto:** Atención al Cliente Automatizada para eCommerce — UIDE (Vinculación con la Sociedad · Grupo 8)  
> **Referencia oficial:** [Chatling Documentation](https://docs.chatling.ai/web-widget/installation/wordpress)

Esta guía en español explica paso a paso cómo integrar un chatbot de **Chatling** en un sitio web o tienda en línea creada con **WordPress** (incluyendo tiendas con **WooCommerce**). Está basada en la documentación oficial de Chatling y redactada en un lenguaje claro para emprendedores y asistentes a las charlas comunitarias.

---

## Requisitos Previos

Antes de empezar, asegúrate de contar con:

1. Una cuenta gratuita en [Chatling](https://chatling.ai/) y un chatbot ya creado.
2. Acceso como **Administrador** al panel de tu sitio WordPress (`tusitio.com/wp-admin`).
3. *(Solo si usas WordPress.com)* Ten en cuenta que instalar plugins externos en `wordpress.com` requiere un plan que admita plugins; en instalaciones propias de **WordPress.org** (hosting tradicional) los plugins gratuitos funcionan sin restricciones.

---

## Paso 1: Obtener el código de inserción en Chatling

1. Inicia sesión en tu panel de **Chatling** (`app.chatling.ai`).
2. Selecciona el chatbot que deseas publicar en tu tienda.
3. En el menú lateral izquierdo, haz clic en **Deploy** (Desplegar).
4. Ubica la opción **Website Widget** (Widget de sitio web) y haz clic en **Manage** (Administrar).
5. *(Opcional)* Si deseas ajustar los colores, el ícono, el idioma o el modo de visualización (*Floating Chat*, *Inline* o *Fullscreen*), haz clic en **Open widget settings**, realiza los cambios y guarda.
6. Copia el código del widget que aparece en pantalla. Tendrá una estructura similar a la que utilizamos en nuestra demostración:

```html
<script> window.chtlConfig = { chatbotId: "3312913572" } </script>
<script async data-id="3312913572" id="chtl-script" type="text/javascript" src="https://chatling.ai/js/embed.js"></script>
```

> **Nota:** Reemplaza `3312913572` por el identificador (`chatbotId`) propio de tu chatbot si estás conectando tu propia cuenta de Chatling.

---

## Paso 2: Instalar el chatbot en WordPress

La documentación oficial de Chatling propone **dos métodos**. Recomendamos el **Método 1** para la mayoría de los usuarios porque es más seguro y no se pierde al actualizar el tema de WordPress.

### Método 1: Usando un plugin (Recomendado)

Este método evita editar archivos internos del tema y funciona con cualquier plantilla o tienda WooCommerce.

1. Inicia sesión en tu panel de administración de **WordPress**.
2. En el menú izquierdo, ve a **Plugins** → **Añadir nuevo plugin** (*Plugins > Add New Plugin*).
3. En el buscador superior derecho, escribe **Insert Headers and Footers** (por ejemplo, *WP Headers and Footers* de **WPBrigade**, o alternativamente **WPCode**).
4. Haz clic en **Instalar ahora** (*Install Now*) y luego en **Activar** (*Activate*).
5. En el menú lateral de WordPress, ingresa a **Ajustes** → **WP Headers and Footers** (*Settings > WP Headers and Footers*).
   - *(Si instalaste WPCode, la ruta es **Fragmentos de código** → **Cabecera y pie de página**).*
6. Pega el código de Chatling que copiaste en el Paso 1 dentro de la casilla **Scripts en la cabecera** (*Header*) — o en la sección *Body/Footer* si prefieres que cargue al final de la página.
7. Haz clic en **Guardar cambios** (*Save Changes*).

---

### Método 2: Usando el Editor de archivos de temas (Usuarios técnicos)

Utiliza esta opción solo si prefieres no instalar plugins adicionales y sabes respaldar tu sitio.

> **Advertencia:** Si actualizas tu tema principal en el futuro, los cambios hechos directamente en `header.php` podrían sobrescribirse. Para evitarlo, se recomienda usar un **tema hijo (*Child Theme*)** o el Método 1.

1. En el panel de WordPress, ve a **Apariencia** → **Editor de archivos de temas** (*Appearance > Theme File Editor*).
2. En la columna derecha bajo **Archivos del tema** (*Theme Files*), busca y haz clic en **`header.php`** (*Cabecera del tema*).
3. Desplázate hasta encontrar la etiqueta de cierre `</head>`.
4. Pega el código de Chatling **justo antes** de `</head>`:

```html
  <!-- Chatbot Chatling -->
  <script> window.chtlConfig = { chatbotId: "3312913572" } </script>
  <script async data-id="3312913572" id="chtl-script" type="text/javascript" src="https://chatling.ai/js/embed.js"></script>
</head>
```

5. Haz clic en **Actualizar archivo** (*Update File*) para guardar los cambios.

---

### Alternativa con Elementor o Constructores Visuales

Si utilizas **Elementor Pro** o un maquetador visual y deseas mostrar el chatbot solo en páginas específicas (por ejemplo, en el catálogo de productos o en la página de contacto):

- Con **Elementor Pro:** ve a **Elementor** → **Código personalizado** (*Custom Code*), crea un nuevo bloque, elige la ubicación `</head>` o `</body>`, pega el script de Chatling y define en qué páginas se mostrará.
- Para un chatbot incrustado dentro de una sección (*modo Inline*): arrastra un widget de **HTML personalizado** dentro de la página y pega ahí el código configurado con `displayType: "page_inline"`.

---

## Paso 3: Verificar que el chatbot funcione

1. Abre tu sitio web en una **ventana de incógnito** del navegador.
2. Verifica que el ícono flotante del chatbot aparezca en la esquina configurada (por defecto, esquina inferior derecha).
3. Haz clic en el ícono y realiza una pregunta de prueba (por ejemplo: *"¿Cuáles son los horarios de atención?"* o *"¿Hacen envíos?"*).
4. Comprueba también la vista desde un **teléfono celular** para asegurarte de que la burbuja del chat no tape botones importantes (como el botón de WhatsApp o el carrito de compras).

---

## Solución de Problemas Frecuentes

| Problema | Causa probable | Cómo resolverlo |
| :--- | :--- | :--- |
| El chatbot no aparece después de guardar | Caché de WordPress o del servidor (WP Rocket, LiteSpeed, Cloudflare) | Limpia la caché del plugin de rendimiento y recarga la página en modo incógnito (`Ctrl + Shift + R`). |
| El widget carga en pruebas pero no en el dominio final | Restricción de dominios permitidos en Chatling | En Chatling, revisa la configuración de seguridad / dominios permitidos y agrega el dominio exacto de tu tienda (ej. `mitienda.com`). |
| No aparece la opción *Editor de archivos de temas* | El tema usa *Full Site Editing* (temas de bloques) o la edición está desactivada por seguridad | Utiliza el **Método 1 (Plugin)**, que funciona en todos los temas modernos de WordPress. |
| El chat se superpone con otro botón flotante | Hay otro widget en la misma esquina (ej. WhatsApp o "Volver arriba") | En Chatling → **Widget Settings**, cambia la posición del ícono a la esquina inferior izquierda o ajusta el margen. |

---

## Buenas Prácticas para tu Tienda WordPress / WooCommerce

- **Entrena tu chatbot con tus políticas reales:** sube tus horarios, costos y tiempos de envío, tallas, métodos de pago y política de cambios para que las respuestas sean útiles desde el primer día.
- **Usa mensajes de bienvenida claros:** invita al visitante a preguntar (ej. *"¡Hola! ¿Necesitas ayuda con tallas, envíos o pedidos?"*).
- **Revisa las conversaciones periódicamente:** identifica qué preguntan más tus clientes en Chatling para mejorar tanto el catálogo como las respuestas del asistente.

---

[Volver al README principal](../README.md) · [Ver Guía para HTML Propio](./guia-html-propio.md)
