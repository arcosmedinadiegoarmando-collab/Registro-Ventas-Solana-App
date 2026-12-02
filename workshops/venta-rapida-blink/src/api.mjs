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
        const host = req.headers.host??'localhost:8787';
        const urlGET='http://'+host+'/api/actions/venta-rapida';
        res.writeHead(200,{...HEADERS,'content-type':'text/html; charset=utf-8'});
        res.end('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Viajes Blink Demo</title><body style="font:18px system-ui;max-width:760px;margin:6vh auto;padding:20px"><h1>Viajes Blink Demo</h1><p>Action API para registrar ventas de viaje por 150 unidades de prueba en Solana Devnet.</p><p>La API GET describe la venta y POST prepara la transacción. Solo la autoridad del negocio puede autorizarla.</p><p><a href="'+urlGET+'">Ver descripción de la Action (GET)</a></p><p><a href="/actions.json">Ver actions.json</a></p><p>No es una página de pagos ni registra ventas automáticamente al abrir el enlace.</p></body></html>');
        return;
      }
      return responder(res,404,{message:'Ruta no encontrada'});
    } catch(err) {
      console.error('API:',err.message);
      return responder(res,err.status??500,{message:err.message??'Error al preparar la Action'});
    }
  });
}
