import { crearServidor } from '../src/api.mjs';
const port=Number(process.env.PORT??8787);
if(!Number.isInteger(port)||port<1024||port>65535)throw new Error('Puerto inválido.');
const srv=crearServidor();
srv.listen(port,'0.0.0.0',()=>{
 console.log('SOLANA ACTIONS - servidor activo');
 console.log('Abre el puerto '+port+' en la pestaña PUERTOS de Codespaces.');
 console.log('GET /api/actions/venta-rapida');
 console.log('POST /api/actions/venta-rapida?sku=B0002 (requiere autoridad del negocio)');
 console.log('GET /actions.json');
 console.log('El servidor no firma por sí mismo ni cobra dinero.');
});
