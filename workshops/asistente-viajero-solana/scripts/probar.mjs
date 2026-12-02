import {mkdirSync,writeFileSync} from 'node:fs';
import {consultarRegistro} from '../src/consulta.mjs';
const v=await consultarRegistro();
console.log('ASISTENTE VIAJERO / CONSULTA RPC SOLANA DEVNET');
console.log('Negocio:',v.negocio,'| Programa:',v.programa);
console.log('Clientes:',v.numeroClientes,'| Ventas:',v.totalVentas,'| Total:',v.montoTotal,'unidades de prueba');
for(const c of v.clientes){console.log('Cliente',c.id,c.nombre,'| Ventas:',c.compras);for(const x of c.ventas)console.log('  ',x.sku,x.descripcion,x.monto);}
if(!v.numeroClientes||!v.totalVentas)throw new Error('Faltan clientes o ventas reales para probar el agente.');
console.log('CONSULTA ON-CHAIN APROBADA: clientes y ventas leídos directamente en Devnet.');

mkdirSync('evidencias',{recursive:true});
writeFileSync('evidencias/resultado-rpc.json',JSON.stringify({
  proyecto:'Asistente Viajero Solana',
  taller:'Solana Agent e IA aplicada',
  tipo:'lectura RPC on-chain sin modelo de IA',
  verificacion:'APROBADA',
  datos:v,
  nota:'La lectura on-chain se ha comprobado. Para certificar la parte de IA debe invocarse además un modelo con herramienta real.'
},null,2)+'\n');
console.log('Evidencia RPC guardada en evidencias/resultado-rpc.json');
