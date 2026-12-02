# Evidencias — Taller 1: Solana Agent e IA aplicada

**Estado: pruebas técnicas completadas en Solana Devnet y con un modelo de IA real.** No equivale a una certificación aprobada por WayLearn: la revisión y el resultado final corresponden al evaluador.

## Pruebas realizadas

| Prueba | Resultado | Comprobante |
| --- | --- | --- |
| Lectura RPC del registro de ventas en Solana Devnet | **APROBADA**: 1 cliente, 1 venta y 150 unidades de práctica | [resultado-rpc.json](./resultado-rpc.json) |
| Integración de IA con una herramienta blockchain | **COMPROBADA**: modelo `openai/gpt-oss-20b`, herramienta `consultar_registro_ventas_sol` invocada | [resultado-ia.json](./resultado-ia.json) |
| Interfaz visual | Probada en Codespaces: chat funcional, datos de cliente y venta mostrados | [Código de la interfaz](../public/index.html) |

El negocio de prueba es **Viajes Blink Demo**, en Solana Devnet. El programa consultado es `H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe`. La venta `B0001`, «Reserva de viaje de prueba», tiene un importe de **150 unidades de práctica**, no pesos ni un pago real.

## Cómo se comprobó

1. `npm run agente:probar` leyó las cuentas on-chain y mostró `CONSULTA ON-CHAIN APROBADA`. Generó `resultado-rpc.json`.
2. `npm run agente:web` levantó la interfaz en el puerto **8788** de Codespaces. El chat mostró los datos de la venta.
3. Con Groq y `openai/gpt-oss-20b`, se preguntó por clientes y ventas. El modelo invocó `consultar_registro_ventas_sol`, respondió con los resultados obtenidos y generó `resultado-ia.json`.

**Límites observados:** una pregunta inicial («Hola me puede ayudar») produjo un error HTTP 400 del proveedor; una pregunta posterior sobre clientes y ventas sí terminó correctamente. La aplicación es de solo lectura; no crea ventas ni transfiere fondos. La interfaz alojada en Codespaces depende de que el servidor esté encendido y no es un servicio público permanente.

Ningún archivo de evidencia incluye claves privadas ni API Keys. El proyecto y sus instrucciones están en el [README principal del Taller 1](../README.md).
