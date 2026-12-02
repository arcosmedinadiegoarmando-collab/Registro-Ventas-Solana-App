# Sellos Viajeros — NFT comprimido Bubblegum V2

**Evidencias técnicas y capturas:** [revisar comprobantes y relación de imágenes](./evidencias/README.md). Las transacciones y resultados JSON ya son públicos; las capturas adicionales se incorporan a GitHub al subir los archivos PNG reales indicados en esa carpeta.


**Solana Workshop Week · Taller 4 — Compressed NFTs**  
**Proyecto:** Diego Armando Arcos Medina · **Red:** Solana Devnet

## Capturas del proyecto

**Verificación DAS en Solana Devnet**

![Verificación DAS en Solana Devnet](./evidencias/01_verificacion_das.png)

**Interfaz de Sellos Viajeros**

![Interfaz de Sellos Viajeros](./evidencias/02_interfaz_sellos.png)

Consulta [todas las capturas y resultados](./evidencias/README.md). Estas imágenes documentan las pruebas y la interfaz; no sustituyen la comprobación de las transacciones ni implican la aprobación de WayLearn.

## Interfaz visual del proyecto

Este ejercicio también cuenta con una [pantalla de presentación visual](../../public/proyectos/index.html) dentro de la galería Solana de Somos Viajeros Mex. La vista correspondiente al proyecto se selecciona en el menú o desde la ruta `/proyectos/index.html#sellos` al ejecutar la aplicación principal en Codespaces (puerto 5173).

La página permite explorar sus resultados y abrir pruebas en Solana Explorer. **Es una interfaz de consulta, no una aplicación que emita nuevos activos o firme transacciones.**

## Qué hace

Emite un reconocimiento de prueba llamado **Sello Viajero - Demo 01** como NFT comprimido (cNFT) usando **Bubblegum V2**. Utiliza un Merkle Tree de 8 hojas, sin colección, y la imagen pública que preparamos para Pasaporte Viajero NFT.

Separamos el ejercicio en tres comprobaciones para no confundir una transacción enviada con una emisión verificada:

1. Crear un árbol Bubblegum V2 con capacidad para 8 cNFTs.
2. Emitir un cNFT usando la hoja 0 y guardar su Asset ID.
3. Verificar la transacción, el árbol y, con una API DAS compatible, nombre y propietario del cNFT.

**Emisión y validación realizadas el 1 de diciembre de 2026.** Se creó el árbol, se emitió el cNFT y se verificaron los datos en DAS de Helius. El activo del Taller 4 es distinto del NFT de Metaplex Core del Taller 3.

## Ejecutar desde Codespaces

Usa el mismo Codespace del Taller 3; ya contiene la wallet local en `../pasaporte-viajero-nft/.privado/wallet-devnet.json`. Se reutiliza como autoridad y pagadora; el programa nunca imprime ni publica la clave privada.

Desde la terminal raíz:

```bash
cd /workspaces/Registro-Ventas-Solana-App
git status
git pull --ff-only origin main
cd workshops/sellos-viajeros-cnft
npm install
npm run arbol:crear
```

Si el árbol se crea correctamente:

```bash
npm run cnft:emitir
npm run cnft:verificar
```

**Importante:** ejecuta `arbol:crear` y `cnft:emitir` una vez. Los scripts detectan cuentas o evidencias existentes para no crear activos duplicados. Si hay un error de RPC, detente y revisa la transacción antes de repetir.

Para publicar las evidencias, una vez confirmadas:

```bash
git add evidencias/arbol.json evidencias/resultado.json
git commit -m "Documentar árbol y cNFT de práctica"
git push origin main
```

No publiques archivos `../pasaporte-viajero-nft/.privado` ni `.privado/`. Puedes copiar capturas de las comprobaciones al directorio `evidencias/`.

## La comprobación DAS

Bubblegum V2 usa la **Digital Asset Standard API (DAS)** para recuperar información sobre cNFTs comprimidos. El RPC público de Solana Devnet **no garantiza soporte DAS**. La consulta del árbol por sí sola es una verificación parcial.

Para completar la verificación DAS, necesitarás un endpoint RPC de Devnet compatible con DAS, por ejemplo de Helius u otro proveedor. En Codespaces proporciona la URL como una variable local y ejecuta:

```bash
read -r -s -p "URL RPC DAS Devnet (no se mostrará): " DAS_RPC_URL; echo
export DAS_RPC_URL
npm run cnft:verificar
unset DAS_RPC_URL
```

El script valida el Asset ID mediante `getAsset`, el propietario, el nombre, la URI y el indicador de compresión. **No pegues claves API dentro del código ni las publiques.**

## Identificadores para una eventual entrega

- **Repositorio:** <https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App>
- **Proyecto:** <https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/tree/main/workshops/sellos-viajeros-cnft>
- **Dirección Devnet (Asset ID cNFT):** `DgunmNaK9tNx4USSkTaRDU235bMQLiMxcK6MiKUJV1g`. Ver [`evidencias/resultado.json`](./evidencias/resultado.json) y [los resultados de verificación](./evidencias/README.md).
- **Formulario de WayLearn:** <https://airtable.com/appqcPkgPHDB6fyz7/pag7ZGotnrKpFosfc/form>

**Plazo de certificación:** WayLearn comunicó una ampliación hasta el **1 de diciembre de 2026 a las 11:59 p. m. CDMX**. El envío no equivale a aprobación.

## Fuentes

- [Metaplex: crear árboles Bubblegum V2](https://www.metaplex.com/docs/smart-contracts/bubblegum-v2/create-trees)
- [Metaplex: emitir cNFT](https://www.metaplex.com/docs/smart-contracts/bubblegum-v2/mint-cnfts)
- [Metaplex: consultar cNFT con DAS](https://www.metaplex.com/docs/smart-contracts/bubblegum-v2/fetch-cnfts)
- Taller 4 compartido por el participante, Workshop Week WayLearn (26 nov 2026).
