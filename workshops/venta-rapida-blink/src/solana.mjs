import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { Connection, Keypair, PublicKey, SystemProgram, Transaction, TransactionInstruction, sendAndConfirmTransaction } from '@solana/web3.js';

export const RPC = 'https://api.devnet.solana.com';
export const connection = new Connection(RPC, 'confirmed');
export const PROGRAM_ID = new PublicKey('H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe');
export const NEGOCIO = 'Viajes Blink Demo';
export const CLIENTE = 'Cliente Blink Prueba';
export const DESCRIPCION = 'Reserva de viaje de prueba';
export const IMPORTE = 150; // Unidades de demostración, no dinero real.
export const EVIDENCIA = resolve('evidencias/resultado.json');
const CLAVE_WALLET = resolve('../pasaporte-viajero-nft/.privado/wallet-devnet.json');

export function wallet() {
  if (!existsSync(CLAVE_WALLET)) throw new Error('Falta la wallet de práctica del proyecto Pasaporte Viajero. Conserva tu Codespace original.');
  const data = JSON.parse(readFileSync(CLAVE_WALLET, 'utf8'));
  if (!Array.isArray(data) || data.length !== 64) throw new Error('Formato de wallet de práctica inválido.');
  return Keypair.fromSecretKey(Uint8Array.from(data));
}
export function guardarResultado(valor) {
  mkdirSync('evidencias', { recursive: true });
  writeFileSync(EVIDENCIA, JSON.stringify(valor, null, 2) + '\n');
}
export function leerResultado() {
  return JSON.parse(readFileSync(EVIDENCIA, 'utf8'));
}
function str(s) {
  const b = Buffer.from(s, 'utf8');
  const len = Buffer.alloc(4);
  len.writeUInt32LE(b.length);
  return Buffer.concat([len, b]);
}
function u16(n) { const b = Buffer.alloc(2); b.writeUInt16LE(n); return b; }
function u32(n) { const b = Buffer.alloc(4); b.writeUInt32LE(n); return b; }
function ix(nombre, argumentos, llaves) {
  const discr = createHash('sha256').update('global:' + nombre).digest().subarray(0, 8);
  return new TransactionInstruction({ programId: PROGRAM_ID, keys: llaves, data: Buffer.concat([discr, ...argumentos]) });
}
function pk(publicKey, isSigner = false, isWritable = false) {
  return { pubkey: publicKey, isSigner, isWritable };
}
export function direcciones(owner, sku = 'B0001') {
  const [registro] = PublicKey.findProgramAddressSync([Buffer.from('registro'), Buffer.from(NEGOCIO), owner.toBuffer()], PROGRAM_ID);
  const [cliente] = PublicKey.findProgramAddressSync([Buffer.from('cliente'), registro.toBuffer(), u16(1)], PROGRAM_ID);
  const [venta] = PublicKey.findProgramAddressSync([Buffer.from('venta'), cliente.toBuffer(), Buffer.from(sku, 'utf8')], PROGRAM_ID);
  return { registro, cliente, venta };
}
export function instruccionVenta(owner, sku) {
  if (!/^B[0-9]{4}$/.test(sku)) throw new Error('SKU inválido. Formato permitido: B0001.');
  const { registro, cliente, venta } = direcciones(owner, sku);
  return ix('registrar_venta', [u16(1), str(sku), str(DESCRIPCION), u32(IMPORTE)], [
    pk(owner, true, true), pk(registro), pk(cliente, false, true), pk(venta, false, true), pk(SystemProgram.programId)
  ]);
}
export function leerVenta(cuenta) {
  if (!cuenta || !cuenta.owner.equals(PROGRAM_ID)) throw new Error('La cuenta de venta no existe o no pertenece al programa Advanced.');
  const b = cuenta.data;
  let off = 8; // discriminador Anchor
  const cadena = () => { const n = b.readUInt32LE(off); off += 4; const s = b.subarray(off, off+n).toString('utf8'); off += n; return s; };
  const sku = cadena(), descripcion = cadena(), monto = b.readUInt32LE(off);
  return { sku, descripcion, monto };
}
export async function siguienteSku(owner) {
  const { cliente } = direcciones(owner);
  const c = await connection.getAccountInfo(cliente, 'confirmed');
  if (!c) throw new Error('Aún no existe el cliente de demostración. Ejecuta npm run blink:probar.');
  const b = c.data;
  const length = b.readUInt32LE(10); // 8 discriminator + 2 id_cliente
  const historialPos = 10 + 4 + length + 2;
  const compras = b.readUInt32LE(historialPos);
  if (compras >= 10) throw new Error('El cliente tiene el máximo de 10 ventas de prueba. No se admiten más.');
  for (let n=1;n<=99;n++) {
    const sku = 'B' + String(n).padStart(4,'0');
    if (!(await connection.getAccountInfo(direcciones(owner, sku).venta, 'confirmed'))) return sku;
  }
  throw new Error('No hay más SKU de práctica disponibles.');
}
export async function prepararNegocio() {
  const payer = wallet(), owner = payer.publicKey;
  const balance = await connection.getBalance(owner);
  if (balance < 30_000_000) throw new Error('La wallet de práctica necesita al menos 0.03 SOL en Devnet.');
  const { registro, cliente } = direcciones(owner);
  if (!(await connection.getAccountInfo(registro))) {
    const t = new Transaction().add(ix('crear_registro', [str(NEGOCIO)], [
      pk(owner, true, true), pk(registro, false, true), pk(SystemProgram.programId)
    ]));
    const signature = await sendAndConfirmTransaction(connection, t, [payer]);
    console.log('Negocio creado con la wallet de Codespaces. Firma:', signature);
  } else {
    console.log('Ya existe el negocio de prueba; no se creó otro.');
  }
  const reg = await connection.getAccountInfo(registro, 'confirmed');
  if (!reg?.owner.equals(PROGRAM_ID)) throw new Error('La cuenta de registro no pertenece a tu programa de Devnet.');
  if (!(await connection.getAccountInfo(cliente))) {
    const b = reg.data;
    const nameLen = b.readUInt32LE(40); // 8 Anchor + 32 owner
    const vecLenPos = 40 + 4 + nameLen;
    const count = b.readUInt32LE(vecLenPos);
    const idCounter = b.readUInt16LE(vecLenPos + 4 + count * 32);
    if (idCounter !== 0) throw new Error('El contador del negocio ya avanzó; no se dará de alta un cliente en un ID incorrecto.');
    const t = new Transaction().add(ix('crear_cliente', [str(CLIENTE)], [
      pk(owner, true, true), pk(registro, false, true), pk(cliente, false, true), pk(SystemProgram.programId)
    ]));
    const signature = await sendAndConfirmTransaction(connection, t, [payer]);
    console.log('Cliente 1 creado. Firma:', signature);
  } else {
    console.log('El cliente 1 ya existe; no se creó otro.');
  }
  console.log('REGISTRO PREPARADO', NEGOCIO, '\nAutoridad:', owner.toBase58(), '\nRegistro:', registro.toBase58());
}
