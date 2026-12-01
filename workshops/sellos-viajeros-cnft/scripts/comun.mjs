import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
import { mplBubblegum } from '@metaplex-foundation/mpl-bubblegum';
import { signerIdentity, createSignerFromKeypair } from '@metaplex-foundation/umi';
import { base58 } from '@metaplex-foundation/umi/serializers';
export const RPC = 'https://api.devnet.solana.com';
export const WALLET = resolve('../pasaporte-viajero-nft/.privado/wallet-devnet.json');
export const PRIVATE_DIR = resolve('.privado');
export const TREE_KEY = resolve('.privado/arbol-keypair.json');
export const TREE_STATE = resolve('evidencias/arbol.json');
export const RESULT = resolve('evidencias/resultado.json');
export const URI = 'https://raw.githubusercontent.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/main/workshops/sellos-viajeros-cnft/metadata/sello.json';
export const NAME = 'Sello Viajero - Demo 01';
export function load(path) { return JSON.parse(readFileSync(path,'utf8')); }
export function save(path, data) { mkdirSync(resolve('evidencias'),{recursive:true});writeFileSync(path,JSON.stringify(data,null,2)+'\n'); }
export function firmaString(sig) { return base58.deserialize(sig)[0]; }
export function preparar() {
 if(!existsSync(WALLET)) throw new Error('No encuentro la wallet de práctica del NFT. Abre el mismo Codespace; nunca copies claves a GitHub.');
 const b=load(WALLET);
 if(!Array.isArray(b)||b.length!==64) throw new Error('El archivo de wallet tiene un formato incorrecto.');
 const umi=createUmi(RPC).use(mplBubblegum());
 const kp=umi.eddsa.createKeypairFromSecretKey(Uint8Array.from(b));
 umi.use(signerIdentity(createSignerFromKeypair(umi,kp)));
 return umi;
}
export function arbolFirmante(umi) {
 mkdirSync(PRIVATE_DIR,{recursive:true,mode:0o700});
 if(!existsSync(TREE_KEY)) {
   const kp=umi.eddsa.generateKeypair();
   writeFileSync(TREE_KEY,JSON.stringify(Array.from(kp.secretKey)),{flag:'wx',mode:0o600});
 }
 const b=load(TREE_KEY);
 if(!Array.isArray(b)||b.length!==64) throw new Error('Keypair local del árbol inválido.');
 return createSignerFromKeypair(umi,umi.eddsa.createKeypairFromSecretKey(Uint8Array.from(b)));
}
