# Evidencias — Taller 5: Solana Actions y Blinks

**Estado: prueba completada y verificada en Solana Devnet, 1 de diciembre de 2026.** La API local respondió correctamente a GET y POST, preparó una transacción `registrar_venta`, se firmó con la wallet de práctica y el programa Advanced confirmó la venta. `npm run blink:verificar` devolvió **VERIFICACIÓN APROBADA** y la transacción se reportó como `finalized`.

## Vista previa de las capturas

**Interfaz web de la Action Venta Rápida, abierta en Codespaces.**

![Interfaz web de la Action Venta Rápida, abierta en Codespaces.](./01_interfaz_venta_rapida.png)

**Vista del Taller 5 en la galería de proyectos.**

![Vista del Taller 5 en la galería de proyectos.](./02_galeria_blink.png)

Las dos capturas están publicadas. La API GET/POST y la venta B0001 confirmada se comprueban con `resultado.json` y Solana Explorer. La interfaz no implementa firma de wallet desde el navegador.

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

## Capturas publicadas

Además de los comprobantes on-chain ya publicados, se seleccionaron estas **capturas originales de la ejecución y la interfaz** para facilitar la revisión del Taller 5 — Actions y Blinks:

| Archivo PNG | Qué muestra |
| --- | --- |
| `01_interfaz_venta_rapida.png` | Interfaz de la Action Venta Rápida en Codespaces. |
| `02_galeria_blink.png` | Presentación del proyecto en la galería. |

**Estado de las imágenes:** ya se encuentran publicadas en esta carpeta de GitHub y aparecen a continuación.

Los archivos PNG se pueden abrir o guardar individualmente desde GitHub.

No subas capturas con API Keys, frases de recuperación, wallets privadas ni datos personales reales. La evidencia técnica principal se conserva en los archivos JSON y en las transacciones de Solana Explorer.
