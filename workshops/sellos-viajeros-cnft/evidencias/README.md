# Evidencias — Sellos Viajeros cNFT (Taller 4)

**Estado: árbol creado y cNFT emitido en Solana Devnet.** La transacción de emisión se consultó desde Codespaces y apareció como **finalized**. También se comprobó que el árbol registra una emisión y que el Asset ID se deriva correctamente. **Verificación DAS completada el 1 de diciembre de 2026:** Helius devolvió el nombre, propietario y URI de metadata esperados y confirmó `compressed: true`. El verificador imprimió «VERIFICACIÓN APROBADA». La captura de terminal se conserva en la conversación; aún falta subir el PNG al repositorio.

## Resultados reales

| Prueba | Evidencia |
| --- | --- |
| Árbol Bubblegum V2 | [arbol.json](./arbol.json) |
| Mint del cNFT | [resultado.json](./resultado.json) |
| Dirección del árbol | `9236YZGpJ2Rtnkhfg4wZNxLaKNCQ4Fwem2rt5khYeAdZ` |
| Asset ID del cNFT | `DgunmNaK9tNx4USSkTaRDU235bMQLiMxcK6MiKUJV1g` |
| Propietario de práctica | `Bxda4hrp6sKeSWmxUZEW7V8GRnyJwbHLcfBJf22ajNGD` |
| Creación del árbol | [Solana Explorer](https://explorer.solana.com/tx/3eJjr9fgLAihFD7fRVwj7e26RHWR52TSbp3uz8x42xjyafuVdXjcGYEwKu1ATQ4AVVDyJr1VeggCAD7vRtvzQgLw?cluster=devnet) |
| Emisión del cNFT | [Solana Explorer](https://explorer.solana.com/tx/5KRWcsQuJa4yzckSvPveWQ2nNt4btspA6JS659Fn5rPZw6vfRHpiRgz9QrdFvPUotqLRc42iVx2RXc9W7cuFpP7Z?cluster=devnet) |

## Qué se comprobó

El 1 de diciembre de 2026 se creó un árbol Merkle de capacidad 8 con Bubblegum V2. Se emitió un cNFT en la primera hoja. El comando `npm run cnft:verificar` confirmó el estado `finalized` de la transacción, el contador de una emisión y el Asset ID calculado.

La consulta `getAsset` se completó mediante un endpoint DAS de Helius Devnet. Se compararon el nombre `Sello Viajero - Demo 01`, el propietario `Bxda4hrp6sKeSWmxUZEW7V8GRnyJwbHLcfBJf22ajNGD`, la URI de `metadata/sello.json` y el indicador `compressed: true`. Todos coincidieron. La API Key no se almacena en GitHub.

**No publiques** la URL del endpoint si incluye una clave API, ni el contenido de las carpetas `.privado/`.
