# Evidencias — Taller 5: Solana Actions y Blinks

**Estado actual: proyecto preparado para ejecutar en Solana Devnet.** Falta probarlo desde Codespaces y publicar el archivo `resultado.json`. No se debe afirmar que la operación quedó registrada antes de obtener la firma real.

La prueba usa un negocio de práctica llamado `Viajes Blink Demo` y crea un cliente con la wallet local del proyecto Pasaporte Viajero. Su API implementa:

- **GET** `/api/actions/venta-rapida`: metadata de la venta con título, descripción, icono y botón.
- **POST** `/api/actions/venta-rapida?sku=...`: prepara la transacción `registrar_venta` del programa Advanced.
- **Firma y envío**: la prueba automatizada firma con la wallet de práctica y envía a Devnet.
- **Verificación**: comprueba que la cuenta PDA de la venta existe y que su importe es 150 unidades.

El script `npm run blink:probar` guardará `resultado.json` con la firma, venta y enlaces a Solana Explorer. La API demuestra la infraestructura de una Action; el servidor temporal de Codespaces no representa un Blink desplegado públicamente de manera permanente.

No subas claves ni `.privado/` a GitHub.
