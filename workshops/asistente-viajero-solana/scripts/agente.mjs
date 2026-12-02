import readline from 'node:readline/promises';
import {stdin,stdout} from 'node:process';
import {consultarRegistro} from '../src/consulta.mjs';
const url=(process.env.LLM_BASE_URL??'https://api.groq.com/openai/v1').replace(/\/+$/,'');
const key=process.env.LLM_API_KEY??'';
const model=process.env.LLM_MODEL??'';
if(!model||(!key&&!url.includes('127.0.0.1')&&!url.includes('localhost'))){
 console.error('Faltan LLM_MODEL y/o LLM_API_KEY. Consulta README.md.');
 process.exit(1);
}
const tool={type:'function',function:{name:'consultar_registro_ventas_sol',description:'Consulta clientes, sus ventas y montos reales del negocio Viajes Blink Demo en Solana Devnet. No modifica cuentas.',parameters:{type:'object',properties:{},required:[],additionalProperties:false}}};
const history=[{role:'system',content:'Eres Asistente Viajero Solana. Cuando te pregunten del negocio, sus clientes o ventas, usa la herramienta consultar_registro_ventas_sol para leer las cuentas reales de Solana Devnet. No inventes datos. Los importes son unidades de prueba, no MXN. Responde en español de forma directa.'}];
async function responder(){
 for(let i=0;i<4;i++){
  const resp=await fetch(url+'/chat/completions',{method:'POST',headers:{'content-type':'application/json',...(key?{authorization:'Bearer '+key}:{})},body:JSON.stringify({model,messages:history,tools:[tool],tool_choice:'auto',temperature:0}),signal:AbortSignal.timeout(60000)});
  if(!resp.ok)throw new Error('Proveedor de IA respondió HTTP '+resp.status+'. Revisa modelo y permisos. No compartas tu API Key.');
  const data=await resp.json(),msg=data.choices?.[0]?.message;
  if(!msg)throw new Error('El proveedor no devolvió un mensaje de IA válido.');
  history.push({role:'assistant',content:msg.content??null,...(msg.tool_calls?{tool_calls:msg.tool_calls}:{})});
  if(!msg.tool_calls?.length){console.log('\nAsistente:',msg.content??'Sin respuesta','\n');return;}
  for(const c of msg.tool_calls){
   if(c.type!=='function'||c.function?.name!=='consultar_registro_ventas_sol')throw new Error('La IA solicitó una herramienta desconocida.');
   console.log('[Herramienta] Consultando Solana Devnet...');
   const result=await consultarRegistro();
   history.push({role:'tool',tool_call_id:c.id,content:JSON.stringify(result)});
  }
 }
 throw new Error('Demasiados pasos. Haz una pregunta más concreta.');
}
const rl=readline.createInterface({input:stdin,output:stdout});
console.log('ASISTENTE VIAJERO SOLANA — IA CON HERRAMIENTAS');
console.log('Modelo:',model);
console.log('Prueba: ¿Cuántos clientes y ventas tiene Viajes Blink Demo?');
console.log('Para cerrar, escribe salir.');
try{
 while(true){
  const q=(await rl.question('Tu pregunta: ')).trim();
  if(!q)continue;
  if(['salir','exit'].includes(q.toLowerCase()))break;
  history.push({role:'user',content:q});
  try{await responder();}catch(e){console.error('Error:',e.message);history.splice(1);}
 }
}finally{rl.close();}
