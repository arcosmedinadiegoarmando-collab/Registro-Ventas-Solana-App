import { existsSync } from 'node:fs';
import { Connection, PublicKey } from '@solana/web3.js';
import { createTreeV2 } from '@metaplex-foundation/mpl-bubblegum';
import { preparar, arbolFirmante, RPC, TREE_STATE, load, save, firmaString } from './comun.mjs';
const umi=preparar();
const signer=arbolFirmante(umi);
const tree=signer.publicKey;
const conn=new Connection(RPC,'confirmed');
const registrado=existsSync(TREE_STATE)?load(TREE_STATE):null;
if(registrado && registrado.arbol!==String(tree)) throw new Error('El árbol de la evidencia no coincide con la clave local. No se modificó nada.');
const account=await conn.getAccountInfo(new PublicKey(String(tree)));
if(account) {
 console.log('El árbol ya existe en Solana Devnet. No se creó otro.');
 if(!registrado) save(TREE_STATE,{red:'devnet',arbol:String(tree),autoridad:String(umi.identity.publicKey),firmaCreacion:null,nota:'Cuenta existente; revisar firma manualmente'});
} else {
 if(registrado?.firmaCreacion) throw new Error('Hay evidencia de creación previa pero la cuenta no aparece. No repitas sin revisar la firma en Explorer.');
 const saldo=Number((await umi.rpc.getBalance(umi.identity.publicKey)).basisPoints)/1e9;
 console.log('Saldo Devnet:',saldo,'SOL');
 if(saldo<0.10) throw new Error('Necesitas por lo menos 0.10 SOL de práctica como margen para el árbol.');
 const builder=await createTreeV2(umi,{merkleTree:signer,maxDepth:3,maxBufferSize:8,public:false});
 const respuesta=await builder.sendAndConfirm(umi);
 const firma=firmaString(respuesta.signature);
 save(TREE_STATE,{red:'devnet',arbol:String(tree),autoridad:String(umi.identity.publicKey),maxDepth:3,maxBufferSize:8,capacidad:8,firmaCreacion:firma,fechaUTC:new Date().toISOString()});
 console.log('ÁRBOL BUBBLEGUM V2 CREADO EN DEVNET');
 console.log('Transacción:', 'https://explorer.solana.com/tx/'+firma+'?cluster=devnet');
}
console.log('Dirección del árbol:',String(tree));
console.log('Registro local:',TREE_STATE);
