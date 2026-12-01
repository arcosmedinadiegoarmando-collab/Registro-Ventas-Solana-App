import { existsSync } from 'node:fs';
import { Connection } from '@solana/web3.js';
import { publicKey } from '@metaplex-foundation/umi';
import { fetchTreeConfigFromSeeds, findLeafAssetIdPda } from '@metaplex-foundation/mpl-bubblegum';
import { preparar, RESULT, RPC, NAME, URI, load, save } from './comun.mjs';
if(!existsSync(RESULT))throw new Error('Aún no hay evidencia de emisión. Ejecuta npm run cnft:emitir.');
const d=load(RESULT);
const umi=preparar();
const tree=publicKey(d.arbol);
const conf=await fetchTreeConfigFromSeeds(umi,{merkleTree:tree});
const minted=Number(conf.numMinted);
const [derived]=findLeafAssetIdPda(umi,{merkleTree:tree,leafIndex:0});
const conn=new Connection(RPC,'finalized');
const stat=await conn.getSignatureStatuses([d.firmaMint],{searchTransactionHistory:true});
const val=stat.value[0];
console.log('SELLOS VIAJEROS / BUBBLEGUM V2 / DEVNET');
console.log('Árbol:',d.arbol);
console.log('cNFT Asset ID:',d.asset);
console.log('Número de emisiones del árbol:',minted);
console.log('Estado de transacción:',val?.confirmationStatus??'sin respuesta');
if(minted<1||String(derived)!==d.asset||!val||val.err!==null){
  throw new Error('VERIFICACIÓN FALLIDA: revisar árbol, Asset ID y transacción. No duplicar emisión.');
}
console.log('COMPROBACIÓN ON-CHAIN: árbol con al menos un cNFT y Asset ID derivado correctamente.');
if(val.confirmationStatus!=='finalized') console.log('La transacción aún no aparece como Finalized. Vuelve a ejecutar solo este verificador.');
const url=process.env.DAS_RPC_URL;
if(!url){
 console.log('DAS PENDIENTE: para comprobar nombre y propietario del cNFT necesitas un RPC Devnet con DAS API.');
 console.log('Más información en README.md. La lectura del árbol no sustituye getAsset.');
 process.exit(0);
}
if(!/^https:\/\//.test(url))throw new Error('DAS_RPC_URL debe ser HTTPS.');
const req=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'getAsset',params:{id:d.asset}}),signal:AbortSignal.timeout(30000)});
const j=await req.json();
if(j.error||!j.result)throw new Error('El proveedor DAS no devolvió el cNFT: '+JSON.stringify(j.error??j));
const a=j.result;
const name=a.content?.metadata?.name??'';
const owner=a.ownership?.owner??'';
const uri=a.content?.json_uri??'';
const compression=a.compression?.compressed===true;
console.log('DAS: nombre:',name);
console.log('DAS: propietario:',owner);
console.log('DAS: URI:',uri);
console.log('DAS: comprimido:',compression);
if(name!==NAME||owner!==d.propietario||uri!==URI||!compression)throw new Error('DAS devolvió datos que no coinciden. Revisar.');
console.log('VERIFICACIÓN APROBADA: cNFT comprimido, nombre, propietario y metadata comprobados con DAS.');
