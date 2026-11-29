import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
const RPC = 'https://api.devnet.solana.com';
const FILE = resolve('.privado', 'wallet-devnet.json');
const accion = process.argv[2];
const umi = createUmi(RPC);
if (accion === 'crear') {
  if (existsSync(FILE)) {
    console.log('Ya tienes una wallet local. No se reemplazó.');
    console.log('Para ver su dirección: npm run wallet:direccion');
  } else {
    mkdirSync(resolve('.privado'), { recursive: true, mode: 0o700 });
    const kp = umi.eddsa.generateKeypair();
    writeFileSync(FILE, JSON.stringify(Array.from(kp.secretKey)), { flag: 'wx', mode: 0o600 });
    console.log('Wallet de práctica creada en tu Codespace.');
    console.log('DIRECCIÓN PÚBLICA:', kp.publicKey);
    console.log('IMPORTANTE: .privado/ es un secreto. Nunca subas esa carpeta ni compartas el contenido.');
  }
} else if (accion === 'direccion' || accion === 'saldo') {
  if (!existsSync(FILE)) throw new Error('Aún no existe wallet. Ejecuta npm run wallet:crear');
  const datos = JSON.parse(readFileSync(FILE, 'utf8'));
  if (!Array.isArray(datos) || datos.length !== 64) throw new Error('El archivo local de wallet no tiene 64 bytes.');
  const kp = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(datos));
  console.log('DIRECCIÓN PÚBLICA:', kp.publicKey);
  if (accion === 'saldo') {
    const saldo = await umi.rpc.getBalance(kp.publicKey);
    console.log('Saldo de Devnet:', Number(saldo.basisPoints) / 1e9, 'SOL');
  }
} else {
  console.log('Usos: npm run wallet:crear | npm run wallet:direccion | npm run wallet:saldo');
  process.exitCode = 1;
}
