# Asistente Viajero Solana — Taller 1: Solana Agent e IA aplicada

**Evidencias técnicas y capturas:** [revisar comprobantes y relación de imágenes](./evidencias/README.md). Las transacciones y resultados JSON ya son públicos; las capturas adicionales se incorporan a GitHub al subir los archivos PNG reales indicados en esa carpeta.


**Solana Workshop Week — Proyecto de Diego Arcos**  
**Entorno:** Solana Devnet · **Programa Anchor:** `H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe`

## Capturas del proyecto

**Consulta real de Solana Devnet**

![Consulta real de Solana Devnet](./evidencias/01_consulta_rpc_devnet.png)

**El modelo de IA responde mediante la herramienta Solana**

![El modelo de IA responde mediante la herramienta Solana](./evidencias/03_respuesta_ia_herramienta.png)

Consulta [todas las capturas y resultados](./evidencias/README.md). Estas imágenes documentan las pruebas y la interfaz; no sustituyen la comprobación de las transacciones ni implican la aprobación de WayLearn.

## Qué hace

Una interfaz web de chat que consulta las cuentas públicas del negocio de prueba **Viajes Blink Demo** en Solana Devnet. Muestra los clientes, las ventas activas y los importes registrados en el programa Anchor utilizado en Advanced y en el Taller 5.

El proyecto separa dos funciones que no deben confundirse:

- **Consulta directa RPC:** funciona sin modelo de IA. Permite preguntar por clientes, ventas y totales usando respuestas programadas basadas en cuentas reales de Devnet.
- **Agente con IA:** cuando configuras un proveedor de modelos compatible, el modelo recibe la pregunta, invoca la herramienta `consultar_registro_ventas_sol` y genera su respuesta a partir de los datos actuales de Solana.

La aplicación es de **solo lectura**: no crea ventas, transfiere fondos, solicita claves privadas ni firma transacciones.

## Paso 1 — Probar los datos de Solana

En Cuddly Fiesta, abre una **terminal nueva** y pega los comandos uno por uno:

```bash
cd /workspaces/Registro-Ventas-Solana-App
git fetch origin main
git merge --ff-only origin/main
cd workshops/asistente-viajero-solana
npm install
npm run agente:probar
```

Debes ver `CONSULTA ON-CHAIN APROBADA` junto a los clientes y ventas del negocio `Viajes Blink Demo`. Si aparece un error, revisa la terminal y no inventes un resultado.

## Paso 2 — Abrir la interfaz visual

Desde la misma carpeta, ejecuta:

```bash
npm run agente:web
```

En **PUERTOS** de Codespaces, abre el puerto **8788**. Con el Codespace de práctica abierto, la dirección utilizada es:

https://cuddly-fiesta-jrrxpw6pg5w73jqj6-8788.app.github.dev/

Deja la terminal abierta. Verás un chat, tres preguntas sugeridas y un panel con métricas de Devnet. Antes de conectar un modelo, la interfaz indicará **«Consulta directa Devnet · IA sin conectar»**. Esa prueba **no cuenta por sí sola como integración de IA**.

## Paso 3 — Activar un modelo de IA real

Para el taller de agentes es necesario conectar un proveedor compatible con llamadas a herramientas. Una opción es **GroqCloud**: https://console.groq.com/keys

El proveedor de Groq recomienda modelos de tool use como `openai/gpt-oss-20b`. La disponibilidad efectiva depende del plan y de la cuenta. El modelo antiguo `llama-3.3-70b-versatile` fue retirado de los planes Free/Developer en agosto de 2026; no lo uses como primera opción.

1. Crea una **API Key nueva de Groq** desde la consola. No es la clave de Helius ni la de Phantom. **No la pegues en ChatGPT, README o capturas**.
2. Detén el servidor de la terminal con **Ctrl+C**.
3. En esa misma terminal ejecuta una sola vez:

```bash
read -r -s -p "Pega tu clave privada de Groq: " LLM_API_KEY; echo
```

4. En el mensaje `Pega tu clave privada de Groq:`, **pega únicamente la clave** copiada desde Groq y presiona Enter. Aunque no veas caracteres es normal.
5. Ejecuta estas líneas por separado:

```bash
export LLM_API_KEY
export LLM_BASE_URL="https://api.groq.com/openai/v1"
export LLM_MODEL="openai/gpt-oss-20b"
npm run agente:web
```

6. Vuelve a abrir el puerto **8788** y recarga la página. Ahora debe decir **«IA conectada + consulta de Solana»**. Esa etiqueta solo demuestra que se recibió la configuración: **hay que probar una respuesta real**.

Pregunta: **«¿Cuántos clientes tiene Viajes Blink Demo y qué ventas están activas?»**. Para considerar la IA comprobada, la respuesta del servidor debe indicar que se invocó la herramienta `consultar_registro_ventas_sol` y que los datos concuerdan con la consulta RPC.

**Al terminar**, detén el servidor con Ctrl+C y ejecuta `unset LLM_API_KEY LLM_BASE_URL LLM_MODEL`.

## Evidencias del Taller 1

Guarda capturas sin claves API:

1. Terminal de `npm run agente:probar` mostrando `CONSULTA ON-CHAIN APROBADA`.
2. Interfaz visual en puerto **8788**, con clientes y ventas reales.
3. Interfaz con **IA conectada** y una respuesta fundamentada en los datos de Devnet; debajo debe mostrar `IA + herramienta consultar_registro_ventas_sol`.

**La tercera comprobación ya se realizó:** la respuesta correcta del modelo se muestra en las capturas de prueba, y la ejecución registró `herramientaInvocada: true` en la evidencia de IA.

Después de obtener las verificaciones, el proyecto guarda automáticamente **dos comprobantes sin claves secretas**:

- `evidencias/resultado-rpc.json`: creado por `npm run agente:probar` cuando la lectura blockchain es correcta.
- `evidencias/resultado-ia.json`: creado **solo después de que el modelo de IA invoque la herramienta y responda correctamente** desde la interfaz del puerto 8788.

**Ambos archivos ya están publicados en GitHub.** Si necesitas actualizar resultados con una prueba nueva, desde una terminal en la carpeta del taller ejecuta:

```bash
git add evidencias/resultado-rpc.json evidencias/resultado-ia.json
git commit -m "Documentar consulta RPC y agente IA en Devnet"
git push origin main
```

Si uno de los archivos no existe, **no inventes ni fabriques la prueba**; revisa qué etapa falta completar. El código y la interfaz se publicaron antes que estas pruebas.


- [Ver carpeta de evidencias](./evidencias/README.md)
- [Repositorio público](https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App)
- [Carpeta del proyecto](https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/tree/main/workshops/asistente-viajero-solana)
- [Programa consultado en Solana Explorer](https://explorer.solana.com/address/H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe?cluster=devnet)
- [Formulario WayLearn](https://airtable.com/appqcPkgPHDB6fyz7/pag7ZGotnrKpFosfc/form)

**Estado técnico comprobado:** consulta RPC aprobada y modelo de IA real conectado con llamada a herramienta confirmada. Se publicaron los archivos [`resultado-rpc.json`](./evidencias/resultado-rpc.json) y [`resultado-ia.json`](./evidencias/resultado-ia.json). El primer saludo produjo HTTP 400, pero la pregunta sobre ventas fue respondida correctamente. **La evaluación de WayLearn sigue pendiente de su revisión; estas pruebas no equivalen a certificación otorgada.** La fecha límite ampliada comunicada por WayLearn fue el 1 de diciembre de 2026 a las 11:59 p. m. CDMX; recibir una entrega no garantiza certificación.
