# Pasaporte Viajero NFT

**Evidencias técnicas y capturas:** [revisar comprobantes y relación de imágenes](./evidencias/README.md). Las transacciones y resultados JSON ya son públicos; las capturas adicionales se incorporan a GitHub al subir los archivos PNG reales indicados en esa carpeta.


**Solana Workshop Week 2026 · Taller 3: Metaplex Core**  
**Autor:** Diego Armando Arcos Medina  
**Red:** Solana Devnet (sin SOL real)

Este proyecto crea un reconocimiento digital de práctica llamado **Pasaporte Viajero - Primera Escapada**. Utiliza el SDK oficial de **Metaplex Core** para emitir un *Asset* NFT individual en Solana. El NFT registra un propietario, un nombre y una URI pública con su imagen, descripción y atributos. No es una reserva de viaje ni tiene valor comercial.

**Enfoque de la clase:** Asset, Owner y Metadata. En el taller explicaron que se puede emitir un NFT sin crear una colección. Utilizamos esa modalidad para probar el ciclo completo con la menor complejidad posible.

## Capturas del proyecto

**NFT Pasaporte Viajero en Metaplex Core**

![NFT Pasaporte Viajero en Metaplex Core](./evidencias/01_nft_metaplex.png)

**Interfaz visual del proyecto**

![Interfaz visual del proyecto](./evidencias/04_interfaz_pasaporte.png)

Consulta [todas las capturas y resultados](./evidencias/README.md). Estas imágenes documentan las pruebas y la interfaz; no sustituyen la comprobación de las transacciones ni implican la aprobación de WayLearn.

## Interfaz visual del proyecto

Este ejercicio también cuenta con una [pantalla de presentación visual](../../public/proyectos/index.html) dentro de la galería Solana de Somos Viajeros Mex. La vista correspondiente al proyecto se selecciona en el menú o desde la ruta `/proyectos/index.html#pasaporte` al ejecutar la aplicación principal en Codespaces (puerto 5173).

La página permite explorar sus resultados y abrir pruebas en Solana Explorer. **Es una interfaz de consulta, no una aplicación que emita nuevos activos o firme transacciones.**

## Qué hay en esta carpeta

- [`assets/pasaporte-viajero.svg`](./assets/pasaporte-viajero.svg): imagen original del NFT.
- [`metadata/metadata.json`](./metadata/metadata.json): nombre, descripción, imagen, atributos y archivos.
- [`scripts/wallet.mjs`](./scripts/wallet.mjs): crea y consulta una wallet local de Devnet; guarda la clave en una carpeta ignorada por Git.
- [`scripts/crear-nft.mjs`](./scripts/crear-nft.mjs): emite un Asset Metaplex Core y guarda firma y dirección pública.
- [`scripts/verificar-nft.mjs`](./scripts/verificar-nft.mjs): consulta de nuevo el Asset en Devnet para verificar propietario, nombre y URI.
- [`evidencias/`](./evidencias/): lugar para los resultados reales, enlaces y capturas.

## Cómo ejecutar en GitHub Codespaces

Abre un Codespace del repositorio y abre **Terminal**. Ejecuta los siguientes comandos **uno por uno**:

```bash
cd /workspaces/Registro-Ventas-Solana-App/workshops/pasaporte-viajero-nft
npm install
npm run verificar:archivos
npm run wallet:crear
npm run wallet:direccion
npm run wallet:saldo
```

La wallet se genera exclusivamente en tu Codespace y su archivo se guarda en `.privado/wallet-devnet.json`. **No subas esa carpeta, no copies la clave ni compartas la frase de recuperación.** La dirección pública que muestra `wallet:direccion` sí se puede compartir.

### Cargar SOL de prueba

Utiliza [Solana Devnet Faucet](https://faucet.solana.com/) con esa dirección pública. Si el faucet no funciona, puedes enviar **0.05 SOL de prueba** desde la wallet financiada de Solana Playground. Para esta operación prepara el destinatario en Playground como muestra [`GUIA-PLAYGROUND.md`](./GUIA-PLAYGROUND.md). Nunca transfieras SOL real de Mainnet.

Cuando llegue el saldo, ejecuta:

```bash
npm run wallet:saldo
npm run nft:crear
npm run nft:verificar
```

**Importante:** `nft:crear` genera una sola emisión y se detiene si ya existe `evidencias/resultado.json`. Una ejecución fallida por falta de saldo o metadata no deja evidencia de éxito. El coste estimado de Metaplex Core ronda 0.003 SOL Devnet para un Asset sencillo, según el SDK; usa 0.05 SOL de prueba para tener margen.

### Documentar para entregar

Después de recibir `VERIFICACIÓN APROBADA`, sube el archivo de resultado y capturas de la terminal/explorador:

```bash
git add workshops/pasaporte-viajero-nft/evidencias/resultado.json
git commit -m "Documentar NFT Pasaporte Viajero emitido en Devnet"
git push origin main
```

Si ya estás **dentro de esta carpeta** al ejecutar esos comandos, usa en su lugar `git add evidencias/resultado.json`.

La URL pública de este proyecto es:

<https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/tree/main/workshops/pasaporte-viajero-nft>

Formulario de Solana Workshop Week: <https://airtable.com/appqcPkgPHDB6fyz7/pag7ZGotnrKpFosfc/form>

## Resultado comprobado de la emisión

El 29 de noviembre de 2026 emití un NFT individual de prueba en Solana Devnet. Comprobé su nombre, propietario y URI de metadata mediante el comando `npm run nft:verificar`, que devolvió **VERIFICACIÓN APROBADA**.

- **Activo:** [BWC5R68AgrYxBzo9zXRjeXEpvdFtcJnAxupyNx5NfVFw](https://core.metaplex.com/explorer/BWC5R68AgrYxBzo9zXRjeXEpvdFtcJnAxupyNx5NfVFw?env=devnet).
- **Transacción:** [Consultar en Solana Explorer](https://explorer.solana.com/tx/2r5yWvfmz7HtnmTKPTG7Yk34RWdZLo3WZ2Qt3JdMEc5twEuFt6F4ShXeKa3Ut4nDcDuBBRY2eNq7pXPAfrVVJ8kc?cluster=devnet).
- **Evidencias:** [detalle de la comprobación](./evidencias/README.md) y [resultado.json](./evidencias/resultado.json).

## Límite de la versión de práctica

Este proyecto **no usa la wallet Phantom del navegador**. Genera una wallet local de prueba para evitar el bloqueo de firmas que ocurrió con Codespaces. Tampoco reutiliza ni modifica el programa Rust del Advanced Bootcamp. No incluye una colección ni un sistema automático de puntos. Es un MVP del Taller 3 con la creación y comprobación de un NFT individual, emitido y verificado en Solana Devnet.

**No confundas** el Program ID del Advanced (H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe) con la dirección del NFT: el NFT tendrá una dirección *Asset* nueva que solo conoceremos después de emitirlo.

## Fuentes

- [Metaplex — Creating Assets](https://www.metaplex.com/docs/smart-contracts/core/create-asset)
- [Metaplex — SDK JavaScript](https://www.metaplex.com/docs/smart-contracts/core/sdk/javascript)
- [Metaplex — Umi y wallets](https://www.metaplex.com/docs/dev-tools/umi/getting-started)
- Taller 3, Workshop Week de WayLearn (transcripción del 25 de noviembre de 2026 compartida por el participante).
