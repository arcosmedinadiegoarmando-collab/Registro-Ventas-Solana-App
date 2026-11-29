# Evidencia de emisión en Devnet

Estado inicial: **NFT todavía no emitido**. No se debe presentar el proyecto como mint verificado hasta ejecutar los comandos y guardar las pruebas.

Después de ejecutar `npm run nft:crear`, el archivo `resultado.json` contendrá la dirección del Asset, la firma, el propietario y los enlaces a los exploradores. Puedes subirlo a GitHub porque **no contiene claves privadas**.

Después ejecuta `npm run nft:verificar` y toma una captura de la terminal donde aparezca `VERIFICACIÓN APROBADA` y otra del explorador Metaplex. Sube las capturas a esta carpeta.

Si la wallet no tiene SOL, el comando se detiene y no crea un NFT. No falsifiques una transacción ni inventes un Asset ID.
