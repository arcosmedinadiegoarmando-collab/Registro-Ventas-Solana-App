# Financiar la wallet de prueba desde Solana Playground

Necesitas este paso **solo si** el faucet oficial de Devnet no entrega SOL. La wallet de Playground ya tenía SOL de prueba y esta transferencia no requiere comprar SOL reales.

1. En Codespaces, dentro de `workshops/pasaporte-viajero-nft`, ejecuta `npm run wallet:direccion`. Copia **solo la dirección pública**.
2. Abre [Solana Playground](https://beta.solpg.io/) y selecciona el proyecto `registro_diego`. Asegúrate de ver **Devnet** en la barra inferior y saldo SOL de prueba.
3. Abre `client/client.ts`. Guarda el código anterior por separado si te interesa conservarlo y reemplázalo por este ejemplo, cambiando `PEGA_AQUI_LA_DIRECCION_PUBLICA` por tu nueva dirección **completa**:

```typescript
import { PublicKey, SystemProgram, Transaction, LAMPORTS_PER_SOL } from '@solana/web3.js';

const DESTINO = new PublicKey('PEGA_AQUI_LA_DIRECCION_PUBLICA');
const origen = pg.wallet.publicKey;
if (DESTINO.equals(origen)) throw new Error('El destino no puede ser el origen');
const cantidad = 0.05;
const tx = new Transaction().add(SystemProgram.transfer({
  fromPubkey: origen,
  toPubkey: DESTINO,
  lamports: Math.round(cantidad * LAMPORTS_PER_SOL),
}));
const firma = await pg.sendAndConfirm(tx);
console.log('Transferencia de práctica enviada. Firma:', firma);
console.log('Destino:', DESTINO.toBase58());
```

4. Guarda y pulsa **Run** una sola vez. Comprueba que aparezca una firma. No lo ejecutes otra vez si ya recibiste el saldo.
5. Regresa a Codespaces, ejecuta `npm run wallet:saldo` y confirma que veas aproximadamente `0.05 SOL`.
6. Solo entonces ejecuta `npm run nft:crear` y luego `npm run nft:verificar`.

Si la transacción de Playground da error, **no repitas sin revisar el resultado**: podemos verificar la firma primero. Nunca copies un secreto de Playground ni de Phantom al repositorio.
