import { existsSync } from 'node:fs';
import { Transaction, sendAndConfirmTransaction } from '@solana/web3.js';
import { crearServidor } from '../src/api.mjs';
import { prepararNegocio, wallet, connection, direcciones, leerVenta, EVIDENCIA, leerResultado, guardarResultado, NEGOCIO, IMPORTE, DESCRIPCION } from '../src/solana.mjs';

if (existsSync(EVIDENCIA)) {
  console.log('Ya existe una evidencia de venta. No se registrará otra transacción.');
  console.log('Ejecuta npm run blink:verificar para comprobar los resultados.');
  process.exit(0);
}
await prepararNegocio();
const srv=crearServidor();
await new Promise(resolve=>srv.listen(0,'127.0.0.1',resolve));
const port=srv.address().port;
const base='http://127.0.0.1:'+port;
try {
  const get = await fetch(base+'/api/actions/venta-rapida');
  if(!get.ok) throw new Error('GET Action falló: HTTP '+get.status);
  const meta=await get.json();
  if(!meta.title || !meta.icon || !meta.links?.actions?.[0]?.href)throw new Error('GET no devolvió datos válidos de Solana Action.');
  const href=meta.links.actions[0].href;
  const sku=new URL(href,base).searchParams.get('sku');
  console.log('GET OK:',meta.title,'| SKU:',sku);
  const payer=wallet();
  const post=await fetch(new URL(href,base),{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({account:payer.publicKey.toBase58()})});
  const payload=await post.json();
  if(!post.ok)throw new Error('POST Action falló: '+payload.message);
  if(payload.type!=='transaction' || !payload.transaction)throw new Error('POST no devolvió una transacción Solana.');
  const tx=Transaction.from(Buffer.from(payload.transaction,'base64'));
  const ix=tx.instructions.find(x=>x.programId.toBase58()==='H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe');
  if(!ix || !tx.feePayer.equals(payer.publicKey))throw new Error('La transacción del POST no es del programa o tiene un fee payer inesperado.');
  console.log('POST OK: transacción Anchor preparada; se firmará solamente con la wallet de práctica.');
  const firma=await sendAndConfirmTransaction(connection,tx,[payer],{commitment:'confirmed'});
  const venta=(await connection.getAccountInfo(direcciones(payer.publicKey,sku).venta,'confirmed'));
  const datos=leerVenta(venta);
  if(datos.sku!==sku || datos.descripcion!==DESCRIPCION || datos.monto!==IMPORTE)throw new Error('La venta no coincide. Comprueba la transacción en Explorer antes de repetir.');
  const evidencia={proyecto:'Venta Rapida - Solana Actions y Blinks',taller:'Taller 5',red:'devnet',negocio:NEGOCIO,programId:ix.programId.toBase58(),owner:payer.publicKey.toBase58(),sku,descripcion:DESCRIPCION,monto:IMPORTE,ventaPda:direcciones(payer.publicKey,sku).venta.toBase58(),firma,explorer:'https://explorer.solana.com/tx/'+firma+'?cluster=devnet',fechaUTC:new Date().toISOString(),metodos:{GET:'OK',POST:'OK',firmaWallet:'OK',lecturaOnChain:'OK'},nota:'Venta demostrativa de 150 unidades, sin cobro real. API local probada; la URL pública requiere desplegar el servidor.'};
  guardarResultado(evidencia);
  console.log('PRUEBA ACTIONS COMPLETADA: GET, POST, firma y venta confirmada en Devnet.');
  console.log('SKU:',sku,'| venta PDA:',evidencia.ventaPda);
  console.log('Firma:',firma);
  console.log('Explorer:',evidencia.explorer);
  console.log('Resultado:',EVIDENCIA);
} finally {
 await new Promise(resolve=>srv.close(resolve));
}
