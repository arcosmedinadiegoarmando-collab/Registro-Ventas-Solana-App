import { createServer } from 'node:http';
import { PublicKey, Transaction } from '@solana/web3.js';
import { wallet, connection, direcciones, instruccionVenta, siguienteSku, NEGOCIO, DESCRIPCION, IMPORTE } from './solana.mjs';

const ICON = 'https://raw.githubusercontent.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/main/workshops/pasaporte-viajero-nft/assets/pasaporte-viajero.svg';
const HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'Content-Type, Authorization, Content-Encoding, Accept-Encoding',
  'x-content-type-options': 'nosniff',
  'cache-control': 'no-store'
};
function responder(res,status,data) {
  res.writeHead(status, { ...HEADERS, 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}
function datosGET(sku) {
  return {
    type: 'action', title: 'Viajes Blink Demo - venta rápida',
    icon: ICON,
    description: 'Registro de una venta demostrativa de viaje por 150 unidades en Solana Devnet. No es un cobro real.',
    label: 'Registrar viaje',
    links: { actions: [{ type: 'transaction', label: 'Registrar venta 150', href: '/api/actions/venta-rapida?sku='+sku }] }
  };
}
async function datosPOST(body, sku) {
  const expected = wallet().publicKey;
  let account;
  try { account = new PublicKey(body?.account); } catch { throw Object.assign(new Error('Se requiere una wallet pública válida en el campo account.'),{status:400}); }
  if (!account.equals(expected)) {
    throw Object.assign(new Error('La venta solo puede firmarla la autoridad del negocio de demostración. Usa la wallet de práctica de Codespaces.'),{status:403});
  }
  if (!/^B[0-9]{4}$/.test(sku)) throw Object.assign(new Error('SKU inválido.'),{status:400});
  const { registro, cliente, venta } = direcciones(expected, sku);
  const [r,c,v] = await Promise.all([connection.getAccountInfo(registro),connection.getAccountInfo(cliente),connection.getAccountInfo(venta)]);
  if (!r || !c) throw Object.assign(new Error('Primero prepara el negocio de práctica con npm run blink:probar.'),{status:409});
  if(v) throw Object.assign(new Error('Esta venta ya está registrada. Abre la Action de nuevo para un SKU disponible.'),{status:409});
  const t = new Transaction().add(instruccionVenta(account, sku));
  t.feePayer = account;
  t.recentBlockhash = (await connection.getLatestBlockhash('confirmed')).blockhash;
  const transaction = t.serialize({requireAllSignatures:false,verifySignatures:false}).toString('base64');
  return { type:'transaction', transaction, message:'Registrar '+sku+' por '+IMPORTE+' unidades de prueba. Requiere firma de la autoridad del negocio en Devnet.' };
}
export function crearServidor() {
  return createServer(async (req,res)=>{
    if(req.method==='OPTIONS') return responder(res,200,{});
    try {
      const url = new URL(req.url??'/', 'http://localhost');
      if(req.method==='GET' && url.pathname==='/actions.json') {
        return responder(res,200,{rules:[{pathPattern:'/api/actions/**',apiPath:'/api/actions/**'}]});
      }
      if(req.method==='GET' && url.pathname==='/api/actions/venta-rapida') {
        const sku = await siguienteSku(wallet().publicKey);
        return responder(res,200,datosGET(sku));
      }
      if(req.method==='POST' && url.pathname==='/api/actions/venta-rapida') {
        let raw='';
        for await (const ch of req) {
          raw += ch;
          if (raw.length > 4096) throw Object.assign(new Error('Solicitud demasiado grande.'),{status:413});
        }
        let body;
        try { body = JSON.parse(raw); } catch { throw Object.assign(new Error('El cuerpo debe ser JSON: { "account": "..." }'),{status:400}); }
        return responder(res,200,await datosPOST(body,url.searchParams.get('sku')??''));
      }
      if(req.method==='GET' && url.pathname==='/') {
        res.writeHead(200,{...HEADERS,'content-type':'text/html; charset=utf-8'});
        res.end(`<!doctype html>
<html lang="es">
<head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Viajes Blink Demo | Solana Devnet</title>
 <style>
  :root{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#183046;background:#f5f8fb}
  *{box-sizing:border-box}
  body{margin:0}
  header{background:#08263c;color:#fff;padding:20px 6vw;display:flex;align-items:center;justify-content:space-between;gap:16px}
  .brand{font-weight:800;letter-spacing:.05em}.devnet{font-size:13px;background:#176257;padding:8px 12px;border-radius:30px}
  main{max-width:860px;padding:35px 20px 75px;margin:auto}
  .eyebrow{color:#087b80;text-transform:uppercase;letter-spacing:.14em;font-size:12px;font-weight:750}
  h1{font-size:clamp(30px,5vw,44px);line-height:1.15;margin:10px 0 14px}
  .intro{color:#526478;font-size:17px;line-height:1.6}
  .card{background:#fff;border:1px solid #e4eaf0;border-radius:18px;box-shadow:0 8px 32px #1235530d;margin:24px 0;padding:25px}
  .price{font-size:34px;font-weight:800;margin:8px 0}.muted{color:#66788a}
  .details{display:grid;grid-template-columns:1fr 1fr;gap:16px;border-top:1px solid #edf0f4;margin-top:24px;padding-top:20px}
  .details small{display:block;color:#64748b;margin-bottom:5px}.details strong{font-size:15px}
  button{border:0;border-radius:11px;background:#087f83;color:#fff;padding:14px 20px;font-weight:750;cursor:pointer;font-size:15px}
  button.secondary{background:#edf4f7;color:#134153}
  button:hover{filter:brightness(.95)}
  .actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:23px}
  .note{font-size:14px;color:#596c7d;line-height:1.6;margin-top:20px}
  #resultado{white-space:pre-wrap;overflow-wrap:anywhere;background:#f2f6f9;border-radius:12px;padding:16px;margin-top:17px;display:none;line-height:1.5}
  .technical{font-size:13px}
  .technical a{color:#096c83}
  @media(max-width:560px){.details{grid-template-columns:1fr}.card{padding:18px}header{padding:17px 20px}}
 </style>
</head>
<body>
<header><div class="brand">✈ SOMOS VIAJEROS MEX · DEMO</div><span class="devnet">Solana Devnet</span></header>
<main>
 <div class="eyebrow">Solana Actions y Blinks · Taller 5</div>
 <h1>Viajes Blink Demo</h1>
 <p class="intro">Registra una venta demostrativa de viaje mediante una Action de Solana. Este ejercicio no realiza pagos ni reservas reales.</p>
 <section class="card">
  <span class="eyebrow">Operación preparada</span>
  <h2>Reserva de viaje de prueba</h2>
  <p class="muted">El precio está expresado en unidades de práctica.</p>
  <div class="price">150 <span style="font-size:17px;font-weight:500">unidades</span></div>
  <div class="details">
   <div><small>Negocio de prueba</small><strong>Viajes Blink Demo</strong></div>
   <div><small>Red</small><strong>Solana Devnet</strong></div>
   <div><small>Acción</small><strong>Registrar venta</strong></div>
   <div><small>Autorización</small><strong>Wallet propietaria del negocio</strong></div>
  </div>
  <div class="actions">
   <button id="consultar" type="button">Consultar ficha de la venta (GET)</button>
   <button id="config" class="secondary" type="button">Ver configuración de Actions</button>
  </div>
  <div id="resultado" role="status" aria-live="polite"></div>
  <p class="note"><strong>¿Por qué no hay botón para pagar?</strong> La API ya preparó y verificó una venta en Devnet mediante una wallet de práctica desde Codespaces. Esta página permite consultar las Actions; todavía no conecta ni solicita firmas desde una wallet del navegador.</p>
 </section>
 <section class="card" style="border-left:4px solid #10a08c">
  <span class="eyebrow">Resultado de la prueba</span>
  <h2>Venta B0001 confirmada en Devnet</h2>
  <p class="muted">Reserva de viaje de prueba · 150 unidades · operación de demostración, sin pago real.</p>
  <p><a href="https://explorer.solana.com/tx/2i3KKctEdA2M4upfnUSsEu4ZbzBsw5FGAEgQLJrnPyY4J27rVXafr3XBrotSonxvnN1rULN9mixNfM3tYHNySSoD?cluster=devnet" target="_blank" rel="noopener noreferrer" style="color:#087b80;font-weight:750">Ver transacción confirmada en Solana Explorer ↗</a></p>
  <p class="note">En esta prueba, GET y POST prepararon la transacción y la wallet de práctica del propietario la firmó desde Codespaces. Esta página todavía no realiza firmas desde el navegador.</p>
 </section>
 <section class="card technical">
  <strong>Para revisión técnica</strong>
  <p>Las rutas de la API devuelven datos JSON, no páginas visuales. Es el comportamiento correcto de una Solana Action.</p>
  <p><a href="/api/actions/venta-rapida">Abrir respuesta JSON del GET</a> · <a href="/actions.json">Abrir archivo técnico actions.json</a></p>
 </section>
</main>
<script>
 const out=document.getElementById('resultado');
 async function mostrar(ruta,tipo){
  out.style.display='block';out.textContent='Consultando Solana Action...';
  try{
   const respuesta=await fetch(ruta);
   const datos=await respuesta.json();
   if(!respuesta.ok)throw new Error(datos.message||'Error HTTP '+respuesta.status);
   if(tipo==='action'){
    const link=datos.links?.actions?.[0]?.href||'No disponible';
    out.textContent='FICHA DE LA ACTION\\n\\nTítulo: '+datos.title+'\\nDescripción: '+datos.description+'\\nBotón: '+(datos.label||datos.links?.actions?.[0]?.label)+'\\nRuta POST: '+link+'\\n\\nEl POST prepara una transacción; la wallet debe firmarla antes de enviarla a Devnet.';
   }else{
    out.textContent='CONFIGURACIÓN DE SOLANA ACTIONS\\n\\n'+JSON.stringify(datos,null,2)+'\\n\\nEste archivo sirve para que un cliente compatible descubra las rutas de la API.';
   }
  }catch(e){out.textContent='No fue posible consultar la API: '+e.message+'\\nComprueba que el servidor siga activo en el puerto 8787.';}
 }
 document.getElementById('consultar').addEventListener('click',()=>mostrar('/api/actions/venta-rapida','action'));
 document.getElementById('config').addEventListener('click',()=>mostrar('/actions.json','rules'));
</script>
</body></html>`);
        return;
      }
      return responder(res,404,{message:'Ruta no encontrada'});
    } catch(err) {
      console.error('API:',err.message);
      return responder(res,err.status??500,{message:err.message??'Error al preparar la Action'});
    }
  });
}
