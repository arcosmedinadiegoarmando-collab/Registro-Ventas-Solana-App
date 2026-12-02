import {consultarRegistro} from '../src/consulta.mjs';
const v=await consultarRegistro();
console.log('ASISTENTE VIAJERO / CONSULTA RPC SOLANA DEVNET');
console.log('Negocio:',v.negocio,'| Programa:',v.programa);
console.log('Clientes:',v.numeroClientes,'| Ventas:',v.totalVentas,'| Total:',v.montoTotal,'unidades de prueba');
for(const c of v.clientes){console.log('Cliente',c.id,c.nombre,'| Ventas:',c.compras);for(const x of c.ventas)console.log('  ',x.sku,x.descripcion,x.monto);}
if(!v.numeroClientes||!v.totalVentas)throw new Error('Faltan clientes o ventas reales para probar el agente.');
console.log('CONSULTA ON-CHAIN APROBADA: clientes y ventas leídos directamente en Devnet.');
