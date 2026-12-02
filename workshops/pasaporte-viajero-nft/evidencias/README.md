# Evidencias de emisión — Pasaporte Viajero NFT

**NFT emitido y verificado en Solana Devnet.** La emisión fue realizada el 29 de noviembre de 2026 a las 22:38, hora de Ciudad de México.

La transacción finalizó correctamente y la verificación de `npm run nft:verificar` confirmó que el activo existe en Devnet y coincide con el nombre, propietario y URI de metadata esperados.

## Comprobaciones verificables

- [NFT e imagen en Metaplex Core Explorer](https://core.metaplex.com/explorer/BWC5R68AgrYxBzo9zXRjeXEpvdFtcJnAxupyNx5NfVFw?env=devnet)
- [Transacción con estado Success y Finalized en Solana Explorer](https://explorer.solana.com/tx/2r5yWvfmz7HtnmTKPTG7Yk34RWdZLo3WZ2Qt3JdMEc5twEuFt6F4ShXeKa3Ut4nDcDuBBRY2eNq7pXPAfrVVJ8kc?cluster=devnet)
- [Datos de la emisión: resultado.json](./resultado.json)
- [Código de verificación](../scripts/verificar-nft.mjs)

## Las tres capturas de pantalla

1. `01_nft_metaplex.png`: vista del NFT y su imagen en Metaplex Core Explorer.
2. `02_transaccion_finalizada.png`: resumen de Solana Explorer con estado `Success` y confirmación `Finalized`.
3. `03_verificacion_codespaces.png`: terminal de Codespaces con `VERIFICACIÓN APROBADA`.

Las tres capturas **ya se incluyeron en el paquete ZIP de entrega preparado en la conversación**. Para que también se vean aquí en GitHub, hay que subir esos tres archivos PNG a esta carpeta desde **Add file → Upload files**. El archivo `resultado.json` y los enlaces anteriores ya están publicados y permiten revisar la emisión sin las capturas.

No se incluyeron claves privadas ni frases de recuperación. El NFT es una demostración educativa en Devnet y no representa una reserva ni una operación comercial.

## Capturas para incorporar en GitHub

Además de los comprobantes on-chain ya publicados, se seleccionaron estas **capturas originales de la ejecución y la interfaz** para facilitar la revisión del Taller 3 — Metaplex Core:

| Archivo PNG | Qué muestra |
| --- | --- |
| `01_nft_metaplex.png` | NFT Pasaporte Viajero visible en Metaplex Explorer. |
| `02_transaccion_finalizada.png` | Transacción con confirmación en Solana Explorer. |
| `03_verificacion_codespaces.png` | Verificación de la emisión desde Codespaces. |
| `04_interfaz_pasaporte.png` | Presentación visual del NFT en la galería. |

**Estado de estas imágenes:** las capturas se prepararon en un paquete ZIP fuera de GitHub; **todavía necesitan subirse a esta carpeta**. Por eso esta sección enumera sus nombres, pero no muestra enlaces rotos ni afirma que las imágenes ya estén publicadas.

Para incorporarlas: entra en [esta carpeta de evidencias en la rama main](https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/tree/main/workshops/pasaporte-viajero-nft/evidencias), selecciona **Add file → Upload files**, carga los PNG de este taller y confirma con **Commit changes** en la rama `main`. Después pueden insertarse como imágenes en este README con la sintaxis `![Descripción](./nombre-del-archivo.png)`.

No subas capturas con API Keys, frases de recuperación, wallets privadas ni datos personales reales. La evidencia técnica principal se conserva en los archivos JSON y en las transacciones de Solana Explorer.
