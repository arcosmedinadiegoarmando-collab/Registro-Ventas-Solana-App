import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { consultarRegistro } from './consulta.mjs';

const PORT = Number(process.env.PORT || 8788);
if (!Number.isInteger(PORT) || PORT < 1024 || PORT > 65535) throw new Error('Puerto inválido');
const MODEL = process.env.LLM_MODEL || 'openai/gpt-oss-20b';
const KEY = process.env.LLM_API_KEY || '';
const API_URL = (process.env.LLM_BASE_URL || 'https://api.groq.com/openai/v1').replace(/\/+$/, '');
const IA_ACTIVA = Boolean(KEY.trim());
const PAGE = new URL('../public/index.html', import.meta.url);
const SISTEMA = 'Eres Asistente Viajero Solana, una demostración educativa de consulta a Solana Devnet. Tu única fuente de hechos para responder sobre clientes y ventas es la herramienta consultar_registro_ventas_sol. Los montos son unidades de práctica, NO MXN ni pagos reales. No inventes datos, fechas, propietarios ni operaciones. Si el usuario solicita crear ventas o mover fondos, explica que el agente es de solo lectura. Contesta en español natural de México, en máximo 110 palabras.';
const HERRAMIENTA = {
  type: 'function',
  function: {
    name: 'consultar_registro_ventas_sol',
    description: 'Lee desde el RPC de Solana Devnet los clientes, ventas, importes y estado actual del negocio Viajes Blink Demo. No crea transacciones ni solicita firmas.',
    parameters: { type: 'object', properties: {}, required: [], additionalProperties: false }
  }
};
const HEADERS = {
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
  'content-security-policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
};
function json(res, status, obj) {
  res.writeHead(status, { ...HEADERS, 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}
function salidaLocal(q, d) {
  const s = q.toLocaleLowerCase('es');
  if (/cliente|persona/.test(s)) {
    const nombres = d.clientes.map(c => c.nombre).join(', ');
    return 'El negocio ' + d.negocio + ' tiene ' + d.numeroClientes + ' cliente(s) activo(s) en Devnet: ' + (nombres || 'ninguno') + '. Estos datos se leyeron directamente desde Solana.';
  }
  if (/total|sum|importe|cu[aá]nto|monto|precio/.test(s)) {
    return 'Las ' + d.totalVentas + ' venta(s) activas suman ' + d.montoTotal + ' unidades de prueba. No son pesos mexicanos ni pagos reales.';
  }
  if (/sku|producto|venta|reserv/.test(s)) {
    const lineas = d.clientes.flatMap(c => c.ventas.map(v => 'Cliente ' + c.nombre + ': ' + v.sku + ', ' + v.descripcion + ', ' + v.monto + ' unidades'));
    return lineas.length ? 'Encontré ' + d.totalVentas + ' venta(s) activas en Devnet:\n' + lineas.join('\n') : 'No hay ventas activas en este registro.';
  }
  return 'Leí el registro ' + d.negocio + ' en Solana Devnet: ' + d.numeroClientes + ' cliente(s) y ' + d.totalVentas + ' venta(s) por ' + d.montoTotal + ' unidades de prueba. Puedes preguntarme por clientes, ventas o importes.';
}
function validarSalidaIA(value) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('El modelo no devolvió una respuesta visible.');
  return value.trim().slice(0, 3000);
}
async function pedirModelo(messages, toolChoice) {
  const resp = await fetch(API_URL + '/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + KEY },
    body: JSON.stringify({
      model: MODEL, temperature: 0, max_completion_tokens: 900,
      messages, tools: [HERRAMIENTA], tool_choice: toolChoice
    }),
    signal: AbortSignal.timeout(45000)
  });
  if (!resp.ok) {
    const code = resp.status;
    if (code === 401 || code === 403) throw new Error('IA no autorizada (' + code + '). Revisa la clave del proveedor.');
    if (code === 404) throw new Error('El modelo no existe en tu proyecto de IA. Comprueba LLM_MODEL.');
    if (code === 429) throw new Error('Se alcanzó el límite de solicitudes del proveedor de IA.');
    throw new Error('El proveedor de IA respondió HTTP ' + code + '.');
  }
  const payload = await resp.json();
  const message = payload?.choices?.[0]?.message;
  if (!message) throw new Error('El proveedor no devolvió una respuesta compatible.');
  return message;
}
async function responderIA(pregunta) {
  const messages = [{ role: 'system', content: SISTEMA }, { role: 'user', content: pregunta }];
  const primera = await pedirModelo(messages, 'required');
  const calls = primera.tool_calls || [];
  if (calls.length === 0) throw new Error('El modelo no invocó la herramienta de lectura.');
  if (calls.length > 2 || calls.some(c => c.type !== 'function' || c.function?.name !== 'consultar_registro_ventas_sol')) {
    throw new Error('La IA pidió una operación diferente de la consulta autorizada.');
  }
  const datos = await consultarRegistro();
  messages.push({ role: 'assistant', content: primera.content || null, tool_calls: calls });
  for (const call of calls) messages.push({
    role: 'tool', tool_call_id: call.id, content: JSON.stringify(datos)
  });
  const segunda = await pedirModelo(messages, 'none');
  const respuesta = validarSalidaIA(segunda.content);
  const evidencia = {
    proyecto: 'Asistente Viajero Solana',
    taller: 'Solana Agent e IA aplicada',
    modo: 'Modelo de IA con llamada a herramienta',
    modelo: MODEL,
    herramienta: 'consultar_registro_ventas_sol',
    herramientaInvocada: true,
    red: 'devnet',
    programa: datos.programa,
    negocio: datos.negocio,
    clientes: datos.numeroClientes,
    ventas: datos.totalVentas,
    totalUnidadesDePrueba: datos.montoTotal,
    fechaUTC: new Date().toISOString(),
    nota: 'La respuesta se obtuvo con un proveedor de IA y datos consultados por RPC. No se guardan claves, prompts ni wallets privadas.'
  };
  // Guardamos evidencia solo después de que la IA responda y la herramienta se invoque.
  await mkdir(new URL('../evidencias/', import.meta.url), { recursive: true });
  await writeFile(new URL('../evidencias/resultado-ia.json', import.meta.url), JSON.stringify(evidencia, null, 2) + '\n');
  return { respuesta, datos, herramientaUsada: true, modo: 'IA + Solana RPC', modelo: MODEL };
}
const server = createServer(async (req, res) => {
  try {
    const ruta = new URL(req.url || '/', 'http://localhost');
    if (req.method === 'GET' && ruta.pathname === '/') {
      const html = await readFile(PAGE, 'utf8');
      res.writeHead(200, { ...HEADERS, 'content-type': 'text/html; charset=utf-8' });
      res.end(html); return;
    }
    if (req.method === 'GET' && ruta.pathname === '/api/estado') {
      const d = await consultarRegistro();
      json(res, 200, { datos: d, iaActiva: IA_ACTIVA, modo: IA_ACTIVA ? 'IA + Solana RPC' : 'Consulta directa RPC', modelo: IA_ACTIVA ? MODEL : null });
      return;
    }
    if (req.method === 'POST' && ruta.pathname === '/api/preguntar') {
      let raw = '';
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 2200) { json(res, 413, { error: 'La pregunta es demasiado extensa.' }); return; }
      }
      let p;
      try { p = JSON.parse(raw); } catch { json(res, 400, { error: 'Solicitud JSON inválida.' }); return; }
      const pregunta = typeof p?.pregunta === 'string' ? p.pregunta.trim() : '';
      if (!pregunta || pregunta.length > 350) { json(res, 400, { error: 'Escribe una pregunta de hasta 350 caracteres.' }); return; }
      if (!IA_ACTIVA) {
        const d = await consultarRegistro();
        json(res, 200, { respuesta: salidaLocal(pregunta, d), datos: d, herramientaUsada: false, modo: 'Consulta directa RPC (sin IA)', modelo: null });
        return;
      }
      const result = await responderIA(pregunta);
      json(res, 200, result);
      return;
    }
    json(res, 404, { error: 'Ruta no encontrada.' });
  } catch (error) {
    console.error('Asistente Viajero:', error?.message || 'error');
    json(res, 503, { error: error?.message || 'No fue posible consultar Devnet.' });
  }
});
server.listen(PORT, '0.0.0.0', () => {
  console.log('ASISTENTE VIAJERO SOLANA - servidor activo en puerto ' + PORT);
  console.log('Consulta RPC: Solana Devnet / Viajes Blink Demo');
  console.log(IA_ACTIVA ? 'IA configurada (' + MODEL + '); confirmar la primera respuesta en el navegador.' : 'Modo consulta directa SIN IA. Para conectar un modelo, sigue el README.');
  console.log('Abre el puerto ' + PORT + ' en Codespaces -> PUERTOS.');
});
