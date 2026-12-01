# Evidencias — Sellos Viajeros cNFT (Taller 4)

**Pendiente de ejecución en Devnet.** Aún no hay árbol ni emisión verificada.

Al ejecutar el proyecto se generarán estos archivos de información pública:

- `arbol.json`: dirección del Merkle Tree y firma de creación.
- `resultado.json`: Asset ID del cNFT (hoja 0), firma de mint y propietario.

Antes de describir la prueba como completa debes comprobar que la transacción finalizó y que el cNFT aparece mediante un servicio compatible con **DAS API** (`getAsset`). El RPC público `api.devnet.solana.com` permite consultar la cuenta del árbol, pero no garantiza soporte DAS.

**No subas** `.privado/`, archivos de wallet ni claves.
