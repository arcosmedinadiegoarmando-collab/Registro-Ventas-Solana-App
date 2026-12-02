# Viajeros Points — token SPL de prueba

**Evidencias técnicas y capturas:** [revisar comprobantes y relación de imágenes](./evidencias/README.md). Los comprobantes JSON, las transacciones y las capturas visuales ya están publicados en GitHub.


**Solana Workshop Week 2026 · Taller 2: Tokens SPL**

Autor: Diego Armando Arcos Medina.

Este ejercicio demuestra cómo crear un token SPL, emitir 100 unidades y transferir 25 a una segunda wallet de práctica en **Solana Devnet**. El concepto está inspirado en puntos de recompensas para viajes, pero **todavía no está conectado automáticamente** al registro de compras. No hay valor monetario ni cashback efectivo.

## Capturas del proyecto

**Interfaz de Viajeros Points: 100 puntos de práctica emitidos en Solana Devnet.**

![Interfaz de Viajeros Points: 100 puntos de práctica emitidos en Solana Devnet.](./evidencias/01_interfaz_viajeros_points.png)

[Ver todas las evidencias técnicas del proyecto](./evidencias/README.md).

## Interfaz visual del proyecto

Este ejercicio también cuenta con una [pantalla de presentación visual](../../public/proyectos/index.html) dentro de la galería Solana de Somos Viajeros Mex. La vista correspondiente al proyecto se selecciona en el menú o desde la ruta `/proyectos/index.html#puntos` al ejecutar la aplicación principal en Codespaces (puerto 5173).

La página permite explorar sus resultados y abrir pruebas en Solana Explorer. **Es una interfaz de consulta, no una aplicación que emita nuevos activos o firme transacciones.**

## Qué se comprueba

- Creación de un Mint (token SPL clásico) con 0 decimales.
- Alta de una cuenta de tokens para la wallet emisora y otra para la receptora.
- Emisión total de 100 VPOINT (nombre y símbolo son etiquetas del proyecto; no se publican como metadata on-chain).
- Transferencia de 25 tokens y comprobación final: 75 en la emisora, 25 en la receptora.
- Registro de firma y Mint ID en `evidencias/resultado.json`.

## Ejecutar en tu Codespace

Esta variante reutiliza **solo localmente** la wallet de Devnet que ya creaste en `../pasaporte-viajero-nft/.privado/wallet-devnet.json`. No la cambia ni publica sus claves. También crea una segunda wallet privada de práctica para el destinatario, en la misma carpeta ignorada por Git.

Desde Codespaces, abre la terminal y pega estos comandos **uno por uno**:

```bash
cd /workspaces/Registro-Ventas-Solana-App
git status
git pull --ff-only origin main
cd workshops/viajeros-points-spl
npm install
npm run puntos:emitir
npm run puntos:verificar
```

**No borres el Codespace ni la carpeta `.privado` del NFT antes de ejecutar.** Si Git no puede actualizar por modificaciones locales, resuelve ese mensaje antes de continuar; no uses `git reset --hard`.

Al confirmar `VERIFICACIÓN APROBADA`, publica la evidencia:

```bash
git add evidencias/resultado.json
git commit -m "Documentar emisión y transferencia de Viajeros Points"
git push origin main
```

Desde el sitio de GitHub, agrega capturas de la terminal y del Mint en Explorer a esta [carpeta de evidencias](./evidencias/README.md).

## Cómo verificar

```bash
npm run puntos:verificar
```

Las cuentas y la emisión se verifican directamente en Solana Devnet. La identidad de la wallet no se comparte públicamente hasta que se entregue una dirección en `resultado.json`; jamás compartas claves privadas.

## Entrega

Repositorio: <https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App>

Carpeta del taller: <https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/tree/main/workshops/viajeros-points-spl>

Formulario WayLearn: <https://airtable.com/appqcPkgPHDB6fyz7/pag7ZGotnrKpFosfc/form>

La dirección para el campo «Devnet» será el **Mint ID** que se imprimirá al ejecutar el script, no el Program ID del Advanced ni el NFT del Taller 3.

## Límite de la entrega

El taller mostró un sistema de recompensas por compras; este proyecto únicamente prueba la **creación, emisión y transferencia** de puntos. Si WayLearn exige la integración automática con la venta, será necesario añadirla y demostrarla antes de declarar ese requisito cumplido.

Documentación de referencia: [Token Program](https://solana.com/developers/docs/tokens/quickstart) y [@solana/spl-token](https://solana-labs.github.io/solana-program-library/token/js/).
