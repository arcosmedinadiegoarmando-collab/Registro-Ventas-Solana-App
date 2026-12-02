# Evidencias — Viajeros Points (Taller 2, Tokens SPL)

**Estado: emisión y transferencia comprobadas en Solana Devnet.** La prueba se ejecutó el 1 de diciembre de 2026. El script `npm run puntos:verificar` devolvió **«VERIFICACIÓN APROBADA: 100 tokens SPL creados y 25 transferidos a otra wallet»**.

| Dato | Resultado |
| --- | --- |
| Proyecto | Viajeros Points |
| Token | SPL Token clásico, 0 decimales |
| Mint ID | `DZQxZZUkBE4gaw9Ukj5MkqHMG1p9r1fZnk4hBWzpYegv` |
| Emisión total | 100 VPOINT de prueba |
| Saldo emisor | 75 |
| Saldo receptor | 25 |
| Red | Solana Devnet |
| Evidencia completa | [resultado.json](./resultado.json) |
| Token en Explorer | [Consultar Mint](https://explorer.solana.com/address/DZQxZZUkBE4gaw9Ukj5MkqHMG1p9r1fZnk4hBWzpYegv?cluster=devnet) |
| Emisión en Explorer | [Consultar transacción](https://explorer.solana.com/tx/4HFLZymJgTzNkDiYf1xP48FB5ty6Wv6BuhxoFuSx9ig3iVdLeybZQMvrz6jVwd755XvufhLeegRy7svL5vxEsRVP?cluster=devnet) |
| Transferencia en Explorer | [Consultar transacción](https://explorer.solana.com/tx/5bmwQCihhu81zRhuqHxVCZQKudSd29qPGV4Gbc6eiCaPwh2g6aK6XUrZpbXWqaixwVRG8o1yD7A1AaK4NVX8RJAg?cluster=devnet) |

## Comprobación

El script de emisión creó un Mint en Devnet y dos cuentas asociadas de tokens. Se emitieron 100 tokens de prueba; se transfirieron 25 a una wallet receptora diferente. La lectura posterior contrastó el suministro y los saldos de origen y destino con la red.

Se verificó el resultado desde Codespaces y se publicó el archivo `resultado.json` en GitHub. La captura de la terminal todavía no se ha subido a esta carpeta; las transacciones pueden consultarse mediante las firmas públicas anteriores.

**Alcance real:** esto comprueba el ciclo de emisión y transferencia de tokens SPL. El nombre «Viajeros Points» y el símbolo «VPOINT» son etiquetas en este ejercicio, no metadata registrada on-chain. No existe todavía integración automática con las ventas del programa Advanced ni un cashback comercial.

## Capturas para incorporar en GitHub

Además de los comprobantes on-chain ya publicados, se seleccionaron estas **capturas originales de la ejecución y la interfaz** para facilitar la revisión del Taller 2 — Tokens SPL:

| Archivo PNG | Qué muestra |
| --- | --- |
| `01_interfaz_viajeros_points.png` | Galería visual de Viajeros Points: 100 puntos emitidos. |

**Estado de estas imágenes:** las capturas se prepararon en un paquete ZIP fuera de GitHub; **todavía necesitan subirse a esta carpeta**. Por eso esta sección enumera sus nombres, pero no muestra enlaces rotos ni afirma que las imágenes ya estén publicadas.

Para incorporarlas: entra en [esta carpeta de evidencias en la rama main](https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/tree/main/workshops/viajeros-points-spl/evidencias), selecciona **Add file → Upload files**, carga los PNG de este taller y confirma con **Commit changes** en la rama `main`. Después pueden insertarse como imágenes en este README con la sintaxis `![Descripción](./nombre-del-archivo.png)`.

No subas capturas con API Keys, frases de recuperación, wallets privadas ni datos personales reales. La evidencia técnica principal se conserva en los archivos JSON y en las transacciones de Solana Explorer.
