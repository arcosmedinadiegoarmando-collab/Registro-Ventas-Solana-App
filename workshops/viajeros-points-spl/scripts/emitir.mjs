import { Keypair, Connection, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";
import { createMint, getMint, mintTo, transfer, getOrCreateAssociatedTokenAccount, getAccount } from "@solana/spl-token";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const RPC = "https://api.devnet.solana.com";
const DIR_PRIVADA = resolve("../pasaporte-viajero-nft/.privado");
const WALLET_PAGADORA = resolve(DIR_PRIVADA, "wallet-devnet.json");
const WALLET_CLIENTE = resolve(DIR_PRIVADA, "wallet-cliente-puntos-devnet.json");
const RESULTADO = resolve("evidencias/resultado.json");
const ESTADO = resolve("evidencias/avance.json");
const connection = new Connection(RPC,"confirmed");
function grabar(path,value){mkdirSync(resolve("evidencias"),{recursive:true});writeFileSync(path,JSON.stringify(value,null,2)+"\n");}
function cargarWallet(path){const raw=JSON.parse(readFileSync(path,"utf8"));if(!Array.isArray(raw)||raw.length!==64)throw new Error("Wallet inválida: "+path);return Keypair.fromSecretKey(Uint8Array.from(raw));}
if(!existsSync(WALLET_PAGADORA)) throw new Error("No se encontró la wallet de Pasaporte Viajero en este Codespace. Mantén el proyecto NFT y su carpeta .privado; no subas claves a GitHub.");
const payer=cargarWallet(WALLET_PAGADORA);
if(!existsSync(WALLET_CLIENTE)){const nuevo=Keypair.generate();writeFileSync(WALLET_CLIENTE,JSON.stringify(Array.from(nuevo.secretKey)),{flag:"wx",mode:0o600});}
const destinatario=cargarWallet(WALLET_CLIENTE);
let estado=existsSync(ESTADO)?JSON.parse(readFileSync(ESTADO,"utf8")):{red:"devnet",nombre:"Viajeros Points",simbolo:"VPOINT",decimales:0,fechaInicioUTC:new Date().toISOString()};
if(existsSync(RESULTADO)){
 console.log("La prueba ya quedó registrada. No se emitieron más tokens.");
 console.log("Ejecuta npm run puntos:verificar");
 process.exit(0);
}
console.log("Wallet de práctica:",payer.publicKey.toBase58());
console.log("Destinatario de práctica:",destinatario.publicKey.toBase58());
const saldo=await connection.getBalance(payer.publicKey);
console.log("SOL Devnet:",saldo/LAMPORTS_PER_SOL);
if(saldo<0.05*LAMPORTS_PER_SOL)throw new Error("Se requiere 0.05 SOL Devnet como margen para crear las cuentas de token.");
if(!estado.mint){
 const mint=await createMint(connection,payer,payer.publicKey,null,0);
 estado.mint=mint.toBase58();grabar(ESTADO,estado);console.log("Mint creado:",estado.mint);
}
const mint=new PublicKey(estado.mint);
const origen=await getOrCreateAssociatedTokenAccount(connection,payer,mint,payer.publicKey);
const destino=await getOrCreateAssociatedTokenAccount(connection,payer,mint,destinatario.publicKey);
const datosMint=await getMint(connection,mint);
if(datosMint.decimals!==0)throw new Error("El mint debería tener cero decimales.");
if(datosMint.supply===0n){
 estado.firmaEmision=await mintTo(connection,payer,mint,origen.address,payer,100);
 grabar(ESTADO,estado);
 console.log("100 puntos creados. Firma:",estado.firmaEmision);
}else if(datosMint.supply!==100n){throw new Error("Cantidad emitida inesperada. No se harán más operaciones.");}
const saldoDestino=await getAccount(connection,destino.address);
if(saldoDestino.amount===0n){
 const saldoOrigen=await getAccount(connection,origen.address);
 if(saldoOrigen.amount!==100n) throw new Error("Saldo de origen inesperado. Revisar antes de transferir.");
 estado.firmaTransferencia=await transfer(connection,payer,origen.address,destino.address,payer,25);
 grabar(ESTADO,estado);
 console.log("25 puntos transferidos. Firma:",estado.firmaTransferencia);
}else if(saldoDestino.amount!==25n)throw new Error("El receptor tiene un saldo distinto de 25. Revisar antes de repetir.");
const [m,cuentaOrigen,cuentaDestino]=await Promise.all([
 getMint(connection,mint),getAccount(connection,origen.address),getAccount(connection,destino.address)
]);
if(m.supply!==100n||cuentaOrigen.amount!==75n||cuentaDestino.amount!==25n)throw new Error("La verificación final de saldos no coincide. No se declara terminado.");
const resultado={proyecto:"Viajeros Points - SPL Token",red:"devnet",tecnologia:"SPL Token clásico",
 simbolo:"VPOINT",decimales:0,mint:mint.toBase58(),autoridad:payer.publicKey.toBase58(),
 destinatario:destinatario.publicKey.toBase58(),cuentaOrigen:origen.address.toBase58(),
 cuentaDestino:destino.address.toBase58(),cantidadTotal:100,saldoOrigen:75,saldoDestinatario:25,
 firmaEmision:estado.firmaEmision??null,firmaTransferencia:estado.firmaTransferencia??null,
 explorerMint:`https://explorer.solana.com/address/${mint.toBase58()}?cluster=devnet`,
 explorerTransferencia:estado.firmaTransferencia?`https://explorer.solana.com/tx/${estado.firmaTransferencia}?cluster=devnet`:null,
 fechaUTC:new Date().toISOString(),nota:"Prueba de transferencia de 25 puntos. Sin integración automática a ventas ni valor económico."};
grabar(RESULTADO,resultado);
console.log("PRUEBA SPL COMPLETADA: 100 emitidos, 25 transferidos, 75 restantes.");
console.log("Mint:",resultado.mint);
console.log("Explorer:",resultado.explorerMint);
console.log("Resultado:",RESULTADO);
