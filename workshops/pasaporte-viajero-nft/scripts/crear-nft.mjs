import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
import { create, fetchAsset, mplCore } from '@metaplex-foundation/mpl-core';
import { createSignerFromKeypair, generateSigner, signerIdentity } from '@metaplex-foundation/umi';
import { base58 } from '@metaplex-foundation/umi/serializers';

const RPC = 'https://api.devnet.solana.com';
const NFT_NAME = 'Pasaporte Viajero - Primera Escapada';
const URI = 'https://raw.githubusercontent.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/main/workshops/pasaporte-viajero-nft/metadata/metadata.json';
const WALLET_FILE = resolve('.privado/wallet-devnet.json');
const EVIDENCIA = resolve('evidencias/resultado.json');

if (existsSync(EVIDENCIA)) {
  console.log('Ya hay una emisión registrada en evidencias/resultado.json.');
  console.log('Consulta primero: npm run nft:verificar');
  process.exit(0);
}
if (!existsSync(WALLET_FILE)) throw new Error('Primero ejecuta npm run wallet:crear');
const datos = JSON.parse(readFileSync(WALLET_FILE, 'utf8'));
if (!Array.isArray(datos) || datos.length !== 64) throw new Error('Wallet no válida: formato de 64 bytes requerido.');

// Verificar que la metadata esté publicada antes de emitir.
const respuesta = await fetch(URI, { signal: AbortSignal.timeout(20000) });
if (!respuesta.ok) throw new Error(`La metadata no se puede consultar: HTTP ${respuesta.status}. Debe estar en GitHub antes de continuar.`);
const metadata = await respuesta.json();
if (metadata.name !== NFT_NAME || !metadata.image?.startsWith('https://')) {
  throw new Error('Nombre o imagen de metadata inesperados; no se emitió nada.');
}

const umi = createUmi(RPC).use(mplCore());
const kp = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(datos));
umi.use(signerIdentity(createSignerFromKeypair(umi, kp)));
const balance = await umi.rpc.getBalance(umi.identity.publicKey);
const lamports = Number(balance.basisPoints);
console.log('Wallet de práctica:', umi.identity.publicKey);
console.log('Saldo Devnet:', lamports / 1e9, 'SOL');
if (lamports < 20_000_000) {
  throw new Error('Necesitas al menos 0.02 SOL de prueba en esta wallet. Usa faucet o una transferencia Devnet desde Playground.');
}

const asset = generateSigner(umi);
console.log('Enviando transacción Metaplex Core...');
const tx = await create(umi, {
  asset,
  name: NFT_NAME,
  uri: URI,
  owner: umi.identity.publicKey,
}).sendAndConfirm(umi);
const firma = base58.deserialize(tx.signature)[0];

// El resultado comprobable se conserva localmente; no contiene secretos.
const evidencia = {
  proyecto: NFT_NAME,
  red: 'devnet',
  asset: asset.publicKey,
  owner: umi.identity.publicKey,
  metadata: URI,
  signature: firma,
  explorer: `https://explorer.solana.com/tx/${firma}?cluster=devnet`,
  assetExplorer: `https://core.metaplex.com/explorer/${asset.publicKey}?env=devnet`,
  fechaUTC: new Date().toISOString(),
};
mkdirSync(resolve('evidencias'), { recursive: true });
writeFileSync(EVIDENCIA, JSON.stringify(evidencia, null, 2) + '\n');
console.log('NFT CREADO EN DEVNET');
console.log('Asset:', asset.publicKey);
console.log('Firma:', firma);
console.log('Transacción:', evidencia.explorer);
console.log('NFT:', evidencia.assetExplorer);
console.log('Registro:', EVIDENCIA);
try {
  const onchain = await fetchAsset(umi, asset.publicKey);
  console.log('Verificación directa. Owner:', onchain.owner, '| Nombre:', onchain.name);
} catch (error) {
  console.log('La transacción se confirmó, pero la lectura inmediata falló.');
  console.log('Revisa luego con: npm run nft:verificar');
  console.log('Detalle:', String(error));
}
