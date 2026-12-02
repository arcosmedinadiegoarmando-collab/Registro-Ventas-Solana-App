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
