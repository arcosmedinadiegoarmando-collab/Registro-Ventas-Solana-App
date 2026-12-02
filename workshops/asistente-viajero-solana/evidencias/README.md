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

## Capturas para incorporar en GitHub

Además de los comprobantes on-chain ya publicados, se seleccionaron estas **capturas originales de la ejecución y la interfaz** para facilitar la revisión del Taller 1 — Solana Agent e IA:

| Archivo PNG | Qué muestra |
| --- | --- |
| `01_consulta_rpc_devnet.png` | Consulta RPC aprobada con 1 cliente, 1 venta y 150 unidades. |
| `02_chat_interfaz.png` | Interfaz de chat conectada al negocio de prueba. |
| `03_respuesta_ia_herramienta.png` | Respuesta real del modelo de IA utilizando la herramienta de Solana. |

**Estado de estas imágenes:** las capturas se prepararon en un paquete ZIP fuera de GitHub; **todavía necesitan subirse a esta carpeta**. Por eso esta sección enumera sus nombres, pero no muestra enlaces rotos ni afirma que las imágenes ya estén publicadas.

Para incorporarlas: entra en [esta carpeta de evidencias en la rama main](https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/tree/main/workshops/asistente-viajero-solana/evidencias), selecciona **Add file → Upload files**, carga los PNG de este taller y confirma con **Commit changes** en la rama `main`. Después pueden insertarse como imágenes en este README con la sintaxis `![Descripción](./nombre-del-archivo.png)`.

No subas capturas con API Keys, frases de recuperación, wallets privadas ni datos personales reales. La evidencia técnica principal se conserva en los archivos JSON y en las transacciones de Solana Explorer.
