# Asistente Viajero Solana — Taller 1: Solana Agent e IA aplicada

**Autor:** Diego Armando Arcos Medina  
**Red:** Solana Devnet  
**Programa consultado:** H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe

## Qué hace

Integra un agente conversacional de IA con una herramienta real de consulta RPC. Permite preguntar en español por el negocio de demostración **Viajes Blink Demo** y obtener el número de clientes, sus ventas y la suma de importes que existen en las cuentas on-chain de Solana.

La herramienta **consultar_registro_ventas_sol** lee únicamente información pública del programa Anchor que implementé en Advanced. No modifica cuentas ni necesita claves de wallets. Es una adaptación del proyecto de registro de ventas de los talleres, usando capacidad de llamadas a herramientas, como se mostró en clase.

## Paso 1 — Comprobar las consultas blockchain

Abre GitHub Codespaces (cuddly fiesta) y en la terminal ejecuta, uno por uno:

```bash
cd /workspaces/Registro-Ventas-Solana-App
git status
git pull --ff-only origin main
cd workshops/asistente-viajero-solana
npm install
npm run agente:probar
```

Debe aparecer el cliente y la venta que creamos con el Taller 5 y el mensaje **CONSULTA ON-CHAIN APROBADA**. Esto comprueba la herramienta, **no aún el modelo de IA**.

## Paso 2 — Conectar una IA con uso de herramientas

Esta aplicación puede utilizar un proveedor con API compatible con OpenAI (por ejemplo, Groq si tienes cuenta y modelo compatible) o un servidor local de LM Studio que ofrezca el mismo formato con *tool calling*. Necesitas una API Key válida del proveedor elegido y el nombre de un modelo que admita herramientas. No basta con inventar un nombre de modelo; selecciónalo del catálogo del proveedor.

En la terminal, sin publicar tu clave:

```bash
read -r -s -p 'Pega API Key del proveedor de IA: ' LLM_API_KEY; echo
export LLM_API_KEY
export LLM_BASE_URL='https://api.groq.com/openai/v1'
export LLM_MODEL='NOMBRE_DEL_MODELO_COMPATIBLE_CON_HERRAMIENTAS'
npm run agente:iniciar
```

Cuando termines, escribe **salir** en el agente y después ejecuta:

```bash
unset LLM_API_KEY LLM_MODEL LLM_BASE_URL
```

También puedes utilizar LM Studio si corres el agente en la misma PC donde se ejecuta LM Studio; en Codespaces la dirección 127.0.0.1 se refiere al contenedor, no a tu PC. No publiques una API de IA sin protección.

## Paso 3 — Hacer preguntas

- ¿Cuántos clientes tiene Viajes Blink Demo?
- ¿Cuántas ventas hay registradas?
- ¿Qué compró el cliente y cuánto costó?
- ¿Cuál es el monto total de las ventas?

Para acreditar **IA aplicada** debe verse la llamada a la herramienta **[Herramienta] Consultando Solana Devnet...** y una respuesta correcta del modelo. Si no aparece, no hemos demostrado la integración con la IA.

## Estado y evidencia

**Aún no probado en Codespaces ni conectado a un modelo.** Ver [evidencias](./evidencias/README.md). La primera prueba demostrará la lectura RPC; la segunda probará la IA. No describir el proyecto como terminado antes de ambas.

**Formulario WayLearn:** https://airtable.com/appqcPkgPHDB6fyz7/pag7ZGotnrKpFosfc/form

**Repositorio GitHub:** https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App

**Ubicación específica:** workshops/asistente-viajero-solana

**Dirección en Devnet:** H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe (Program ID propio de registro de ventas).
