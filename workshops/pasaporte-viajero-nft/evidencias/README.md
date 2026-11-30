# Evidencia de emisión del NFT en Solana Devnet

**Resultado: emisión realizada y verificación aprobada.** El NFT «Pasaporte Viajero - Primera Escapada» fue emitido el 29 de noviembre de 2026 a las 22:38, hora de Ciudad de México (2026-11-30T04:38:24.111Z).

| Dato | Valor |
| --- | --- |
| Red | Solana Devnet |
| Activo NFT (Asset) | `BWC5R68AgrYxBzo9zXRjeXEpvdFtcJnAxupyNx5NfVFw` |
| Propietario de práctica | `Bxda4hrp6sKeSWmxUZEW7V8GRnyJwbHLcfBJf22ajNGD` |
| Proyecto | Pasaporte Viajero - Primera Escapada |
| Metadata | [metadata.json](../metadata/metadata.json) |
| Resultado de emisión | [resultado.json](./resultado.json) |
| Comprobación del NFT | [Metaplex Explorer](https://core.metaplex.com/explorer/BWC5R68AgrYxBzo9zXRjeXEpvdFtcJnAxupyNx5NfVFw?env=devnet) |
| Transacción | [Solana Explorer](https://explorer.solana.com/tx/2r5yWvfmz7HtnmTKPTG7Yk34RWdZLo3WZ2Qt3JdMEc5twEuFt6F4ShXeKa3Ut4nDcDuBBRY2eNq7pXPAfrVVJ8kc?cluster=devnet) |

## Prueba realizada

1. Se comprobó el acceso público a los metadatos y a la imagen del NFT.
2. Se generó una wallet local de práctica y se recibió SOL de Devnet.
3. Se ejecutó `npm run nft:crear`; la transacción fue confirmada y se escribió `resultado.json` con la dirección del Asset, firma y propietario.
4. La primera lectura inmediata devolvió `AccountNotFoundError`. Se repitió **solo la lectura** mediante `npm run nft:verificar`, sin emitir un segundo NFT.
5. El verificador mostró **«VERIFICACIÓN APROBADA: el NFT existe en Devnet y pertenece a la wallet de práctica»**. También comprobó el nombre, el propietario y la URI pública de la metadata.

Las capturas de la terminal fueron revisadas durante la sesión. El archivo público `resultado.json` y los exploradores permiten comprobar la operación sin compartir secretos.

**Alcance:** NFT individual emitido con Metaplex Core; no es una colección, reserva, método de pago ni programa comercial de recompensas.
