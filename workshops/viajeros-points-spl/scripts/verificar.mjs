import { Connection,PublicKey } from "@solana/web3.js";
import { getMint,getAccount } from "@solana/spl-token";
import { existsSync,readFileSync } from "node:fs";
if(!existsSync("evidencias/resultado.json"))throw new Error("Aún no hay resultado de la emisión. Ejecuta npm run puntos:emitir.");
const r=JSON.parse(readFileSync("evidencias/resultado.json","utf8"));
const c=new Connection("https://api.devnet.solana.com","confirmed");
const [mint,origen,destino]=await Promise.all([
 getMint(c,new PublicKey(r.mint)),getAccount(c,new PublicKey(r.cuentaOrigen)),getAccount(c,new PublicKey(r.cuentaDestino))
]);
console.log("VIAJEROS POINTS / SOLANA DEVNET");
console.log("Mint:",r.mint);
console.log("Total emitido:",mint.supply.toString());
console.log("Cuenta origen:",origen.amount.toString());
console.log("Cuenta destino:",destino.amount.toString());
const ok=mint.supply===100n&&mint.decimals===0&&origen.amount===75n&&destino.amount===25n;
if(!ok){console.error("REVISAR: los saldos no coinciden con la prueba documentada.");process.exitCode=1;}
else console.log("VERIFICACIÓN APROBADA: 100 tokens SPL creados y 25 transferidos a otra wallet.");
console.log("Mint Explorer:",r.explorerMint);
