<p align="center">
  <img src="./uide-logo.png" alt="Logo UIDE - Universidad Internacional del Ecuador" width="260" />
</p>

<h1 align="center">Atención al Cliente Automatizada para eCommerce con Chatling</h1>

<p align="center">
  <strong>Universidad Internacional del Ecuador (UIDE)</strong><br />
  Materia: <em>Vinculación con la Sociedad</em> · <strong>Grupo 8 — Tema 3: eCommerce</strong>
</p>

<p align="center">
  <a href="./docs/guia-wordpress.md">Guía para WordPress</a> ·
  <a href="./docs/guia-html-propio.md">Guía para HTML Propio</a> ·
  <a href="./index.html">Demo eCommerce de Zapatos</a>
</p>

---

## Acerca del Proyecto

Este repositorio recopila el material práctico, las guías en español y la tienda de demostración (**PasoUrbano**) desarrollados para las charlas comunitarias de la materia **Vinculación con la Sociedad** de la **UIDE**.

El enfoque del **Grupo 8 (Tema 3: eCommerce)** es demostrar cómo cualquier negocio o emprendimiento puede ofrecer **atención al cliente automatizada 24/7** sin conocimientos avanzados de programación ni costos iniciales, reduciendo tiempos de respuesta y mejorando la experiencia de compra.

### Equipo — Grupo 8

| Integrante | 
| :--- | 
| **Kevin Alexander Mejia Quillupangui** | 
| **Isaac Alfredo Hernandez Rey** | 
| **Samuel Alejandro Avalos Pazmiño** | 
| **César Fabián Paredes Pintado** | 
---

## ¿Por qué elegimos Chatling?

Para emprendedores que están dando sus primeros pasos en comercio electrónico, elegimos **[Chatling](https://chatling.ai/)** por tres razones clave:

1. **Integración sencilla con WordPress:** permite agregar el chatbot en pocos minutos usando un plugin gratuito o pegando un fragmento de código, sin modificar la estructura del sitio.
2. **Plan gratuito funcional:** facilita que pequeños emprendimientos prueben y utilicen atención automatizada sin barreras económicas iniciales.
3. **Fácil de usar y configurar:** su panel visual permite entrenar el asistente con preguntas frecuentes, personalizar colores/posición y desplegarlo con un único script.

> Documentación oficial de referencia: [Introduction - Chatling Documentation](https://docs.chatling.ai/introduction)

---

## Estructura del Repositorio

```text
uide-atencion_al_cliente_automatizada/
├── README.md                  # Documentación general del proyecto
├── docs/
│   ├── guia-wordpress.md      # Guía paso a paso en español para WordPress
│   └── guia-html-propio.md    # Guía paso a paso en español para HTML propio
├── index.html                 # Sitio DEMO de eCommerce de zapatos (PasoUrbano)
├── assets/
│   ├── css/styles.css         # Estilos modernos y responsivos de la tienda demo
│   ├── js/app.js              # Catálogo interactivo, filtros, carrito e integración Chatling
│   └── img/                   # Fotografías de catálogo de calzado
├── uide-logo.png              # Logotipo institucional de la UIDE
├── .nojekyll                  # Configuración para publicación limpia en GitHub Pages
└── LICENSE                    # Licencia MIT
```

---

## Documentación Disponible

- **[Guía de Implementación en WordPress (`docs/guia-wordpress.md`)](./docs/guia-wordpress.md)**  
  Basada en la documentación oficial de Chatling y adaptada al español con un enfoque práctico para emprendedores. Incluye la obtención del código en Chatling, el **Método 1 con plugin (recomendado)**, el **Método 2 mediante el editor de temas (`header.php`)**, notas para Elementor/constructores visuales y solución de problemas frecuentes.

- **[Guía de Implementación en HTML Propio (`docs/guia-html-propio.md`)](./docs/guia-html-propio.md)**  
  Basada en la documentación oficial de Chatling y redactada en español. Explica cómo insertar el script del widget, los modos de visualización (`floating`, `page_inline`, `fullscreen`), la configuración con `window.chtlConfig`, el control por código con el SDK `window.Chatling`, dominios permitidos y publicación gratuita en GitHub Pages.

---

## Código del Chatbot Integrado en la Demo

La tienda demo (`index.html`) integra directamente el siguiente fragmento oficial de Chatling:

```html
<script> window.chtlConfig = { chatbotId: "3312913572" } </script>
<script async data-id="3312913572" id="chtl-script" type="text/javascript" src="https://chatling.ai/js/embed.js"></script>
```

---

## Demo: Tienda de Zapatos *PasoUrbano* (GitHub Pages)

El archivo [`index.html`](./index.html) presenta una tienda en línea de calzado (*PasoUrbano*) diseñada como ejemplo realista para las charlas:

- Catálogo de calzado filtrable por categoría (*Running*, *Urbano*, *Trail*, *Casual*, *Formal*, *Botas*), buscador y orden por precio.
- Vista rápida de cada modelo con selector de tallas (EU 36–44) y botón para consultar directamente al asistente virtual.
- Carrito de compras interactivo con cálculo de subtotal, barra de envío gratis y flujo de compra simulado (solo demostrativo).
- Sección educativa con preguntas sugeridas para probar el chatbot en vivo durante la charla.
- Widget flotante de **Chatling** activo en la esquina inferior derecha y botones integrados con el SDK (`window.Chatling.open()`).
