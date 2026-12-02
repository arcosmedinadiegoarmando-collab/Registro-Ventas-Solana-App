import {Connection,PublicKey} from '@solana/web3.js';
const ID=new PublicKey('H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe');
const OWNER=new PublicKey('Bxda4hrp6sKeSWmxUZEW7V8GRnyJwbHLcfBJf22ajNGD');
const NAME='Viajes Blink Demo';
const rpc=new Connection('https://api.devnet.solana.com','confirmed');
const ensure=(v,m)=>{if(!v)throw new Error(m)};
class Reader {
 constructor(data){this.b=data;this.i=8;}
 u16(){ensure(this.i+2<=this.b.length,'Cuenta truncada');const n=this.b.readUInt16LE(this.i);this.i+=2;return n}
 u32(){ensure(this.i+4<=this.b.length,'Cuenta truncada');const n=this.b.readUInt32LE(this.i);this.i+=4;return n}
 pk(){ensure(this.i+32<=this.b.length,'Cuenta truncada');const n=new PublicKey(this.b.subarray(this.i,this.i+32));this.i+=32;return n}
 string(max){const n=this.u32();ensure(n<=max&&this.i+n<=this.b.length,'Campo de texto inválido');const v=this.b.subarray(this.i,this.i+n).toString('utf8');this.i+=n;return v}
 keys(max){const n=this.u32();ensure(n<=max,'Lista demasiado grande');return Array.from({length:n},()=>this.pk())}
}
function r(info,label){ensure(info?.owner.equals(ID),label+' ausente o con programa incorrecto');return new Reader(info.data)}
export async function consultarRegistro() {
 const [registro]=PublicKey.findProgramAddressSync([Buffer.from('registro'),Buffer.from(NAME),OWNER.toBuffer()],ID);
 const reg=r(await rpc.getAccountInfo(registro),'Registro');
 const owner=reg.pk(),nombre=reg.string(30),clientesPda=reg.keys(10),ultimoId=reg.u16();
 ensure(owner.equals(OWNER)&&nombre===NAME,'El negocio consultado no coincide');
 const clientesCuentas=await rpc.getMultipleAccountsInfo(clientesPda);
 const clientes=[];
 for(let i=0;i<clientesPda.length;i++) {
  const c=r(clientesCuentas[i],'Cliente');
  const id=c.u16(),nombreCliente=c.string(30),compras=c.u16(),ventasPda=c.keys(10);
  const idBytes=Buffer.alloc(2);idBytes.writeUInt16LE(id);
  const [pda]=PublicKey.findProgramAddressSync([Buffer.from('cliente'),registro.toBuffer(),idBytes],ID);
  ensure(pda.equals(clientesPda[i]),'PDA de cliente incorrecta');
  const cuentas=await rpc.getMultipleAccountsInfo(ventasPda);
  const ventas=cuentas.map((cuenta,j)=>{
   const v=r(cuenta,'Venta');const sku=v.string(5),descripcion=v.string(50),monto=v.u32();
   const [venta]=PublicKey.findProgramAddressSync([Buffer.from('venta'),clientesPda[i].toBuffer(),Buffer.from(sku)],ID);
   ensure(venta.equals(ventasPda[j]),'PDA de venta incorrecta');
   return {sku,descripcion,monto};
  });
  ensure(compras===ventas.length,'Número de compras no coincide');
  clientes.push({id,nombre:nombreCliente,compras,ventas});
 }
 return {red:'devnet',negocio:nombre,programa:ID.toBase58(),registro:registro.toBase58(),propietario:owner.toBase58(),numeroClientes:clientes.length,ultimoId,totalVentas:clientes.reduce((n,c)=>n+c.ventas.length,0),montoTotal:clientes.reduce((n,c)=>n+c.ventas.reduce((m,v)=>m+v.monto,0),0),unidad:'unidades de práctica, no pesos ni pagos reales',clientes,consultadoUTC:new Date().toISOString()};
}
