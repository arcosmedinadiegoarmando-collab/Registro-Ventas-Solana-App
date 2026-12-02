# Evidencias — Taller 1 Solana Agent e IA aplicada

**Estado: pendiente de probar en Codespaces y conectar un modelo real.** La interfaz web y la herramienta de lectura RPC ya están publicadas en GitHub; todavía no se ha mostrado una invocación exitosa de IA mediante herramientas. No presentar este taller como acreditado hasta completar las pruebas.

## Pruebas necesarias

1. Ejecutar `npm run agente:probar` en `workshops/asistente-viajero-solana` y conservar la captura donde se vea `CONSULTA ON-CHAIN APROBADA` con ventas reales del negocio `Viajes Blink Demo`.
2. Abrir `npm run agente:web` en el puerto **8788** y comprobar que la interfaz muestre clientes, ventas e importe reales en Solana Devnet.
3. Configurar un modelo compatible en el servidor (por ejemplo, Groq `openai/gpt-oss-20b` con clave privada). Abrir el chat, preguntar por clientes y ventas y comprobar que debajo de la respuesta aparezca `IA + herramienta consultar_registro_ventas_sol`. La aplicación verifica que el modelo llame la herramienta antes de redactar una respuesta.

Guardar capturas sin claves API ni frases secretas. Las consultas blockchain son de solo lectura y los importes son unidades de práctica. La pantalla de la galería es de presentación; la interfaz real de chat se abre desde el puerto 8788.

Para los comandos y la explicación de cada paso, consulta el [README del Taller 1](../README.md).
