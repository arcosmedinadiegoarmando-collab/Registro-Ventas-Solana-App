# Evidencias — Taller 5: Solana Actions y Blinks

**Estado: prueba completada y verificada en Solana Devnet, 1 de diciembre de 2026.** La API local respondió correctamente a GET y POST, preparó una transacción `registrar_venta`, se firmó con la wallet de práctica y el programa Advanced confirmó la venta. `npm run blink:verificar` devolvió **VERIFICACIÓN APROBADA** y la transacción se reportó como `finalized`.

## Datos comprobables

| Dato | Resultado |
| --- | --- |
| Evidencia completa | [resultado.json](./resultado.json) |
| Programa Anchor | `H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe` |
| Negocio de prueba | Viajes Blink Demo |
| Venta | SKU `B0001`, Reserva de viaje de prueba |
| Importe | 150 unidades de prueba, no MXN |
| Cuenta PDA de la venta | `5wZtfa5oYThqH2cdUxijAUYKPvD38mGymc1zdeLsAiLU` |
| Transacción | [Consultar en Solana Explorer](https://explorer.solana.com/tx/2i3KKctEdA2M4upfnUSsEu4ZbzBsw5FGAEgQLJrnPyY4J27rVXafr3XBrotSonxvnN1rULN9mixNfM3tYHNySSoD?cluster=devnet) |
| Pruebas realizadas | GET, POST, firma, envío y lectura on-chain |

## Alcance real

El ejercicio prueba una **Solana Action** y el registro efectivo de una venta on-chain en Devnet. El servidor temporal local se utilizó para simular la interacción de cliente; **no se ha desplegado todavía un Blink público permanente** ni se ha implementado cobro real. No publicar wallets secretas ni claves API. El archivo `resultado.json` contiene únicamente identificadores públicos y comprobantes de la operación.

## Capturas para incorporar en GitHub

Además de los comprobantes on-chain ya publicados, se seleccionaron estas **capturas originales de la ejecución y la interfaz** para facilitar la revisión del Taller 5 — Actions y Blinks:

| Archivo PNG | Qué muestra |
| --- | --- |
| `01_interfaz_venta_rapida.png` | Interfaz de la Action Venta Rápida en Codespaces. |
| `02_galeria_blink.png` | Presentación del proyecto en la galería. |

**Estado de estas imágenes:** las capturas se prepararon en un paquete ZIP fuera de GitHub; **todavía necesitan subirse a esta carpeta**. Por eso esta sección enumera sus nombres, pero no muestra enlaces rotos ni afirma que las imágenes ya estén publicadas.

Para incorporarlas: entra en [esta carpeta de evidencias en la rama main](https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/tree/main/workshops/venta-rapida-blink/evidencias), selecciona **Add file → Upload files**, carga los PNG de este taller y confirma con **Commit changes** en la rama `main`. Después pueden insertarse como imágenes en este README con la sintaxis `![Descripción](./nombre-del-archivo.png)`.

No subas capturas con API Keys, frases de recuperación, wallets privadas ni datos personales reales. La evidencia técnica principal se conserva en los archivos JSON y en las transacciones de Solana Explorer.
