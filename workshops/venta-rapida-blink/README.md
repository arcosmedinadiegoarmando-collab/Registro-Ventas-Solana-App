# Venta Rápida — Solana Actions y Blinks

**Evidencias técnicas y capturas:** [revisar comprobantes y relación de imágenes](./evidencias/README.md). Los comprobantes JSON, las transacciones y las capturas visuales ya están publicados en GitHub.


**Solana Workshop Week — Taller 5**  
**Autor:** Diego Armando Arcos Medina  
**Red:** Solana Devnet

## Capturas del proyecto

**Interfaz web de la Action Venta Rápida, abierta en Codespaces.**

![Interfaz web de la Action Venta Rápida, abierta en Codespaces.](./evidencias/01_interfaz_venta_rapida.png)

**Vista del Taller 5 en la galería de proyectos.**

![Vista del Taller 5 en la galería de proyectos.](./evidencias/02_galeria_blink.png)

[Ver todas las evidencias técnicas del proyecto](./evidencias/README.md).

## Interfaz visual del proyecto

Este ejercicio también cuenta con una [pantalla de presentación visual](../../public/proyectos/index.html) dentro de la galería Solana de Somos Viajeros Mex. La vista correspondiente al proyecto se selecciona en el menú o desde la ruta `/proyectos/index.html#blink` al ejecutar la aplicación principal en Codespaces (puerto 5173).

La página permite explorar sus resultados y abrir pruebas en Solana Explorer. **Es una interfaz de consulta, no una aplicación que emita nuevos activos o firme transacciones.**

## Qué desarrollé

Una API compatible con la especificación de **Solana Actions** para registrar una venta sin llenar un formulario: el GET describe la operación y el POST devuelve una transacción sin firmar. La acción reutiliza el programa Anchor que desplegué durante el Advanced, mediante la instrucción `registrar_venta`.

- Programa Advanced: `H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe`.
- Negocio de ejemplo: `Viajes Blink Demo`.
- Venta: `Reserva de viaje de prueba`, importe 150 **unidades de prueba**.
- API: `GET /api/actions/venta-rapida`, `POST /api/actions/venta-rapida?sku=...`, `GET /actions.json`, `OPTIONS`.
- Firma: **siempre la wallet del propietario**, nunca el servidor.
- Entorno: Devnet; no se cobra dinero real ni se reserva ningún viaje.

## Cómo probarlo sin Phantom

Necesitas el Codespace **cuddly fiesta**, que ya contiene la wallet de prueba utilizada en Pasaporte Viajero NFT. No copies ni publiques esa wallet.

Abre una terminal y ejecuta los comandos siguientes, uno por uno:

```bash
cd /workspaces/Registro-Ventas-Solana-App
git status
git pull --ff-only origin main
cd workshops/venta-rapida-blink
npm install
npm run blink:probar
npm run blink:verificar
```

`blink:probar` prepara el negocio y cliente si no existen, abre el servidor HTTP localmente, solicita su metadata GET, solicita mediante POST una transacción para la venta, la firma con la wallet local de prueba, la envía a Devnet y confirma la cuenta resultante. Evita crear otra venta cuando ya existe `evidencias/resultado.json`.

**Si aparece un error de transacción, no repitas de inmediato:** verifica primero en Explorer si llegó a confirmarse. No uses `npm audit fix --force`.

## Ver la Action como página web

En otra terminal, ejecuta:

```bash
cd /workspaces/Registro-Ventas-Solana-App/workshops/venta-rapida-blink
npm run blink:servidor
```

En la pestaña **PUERTOS** de Codespaces, busca el **8787** y abre la dirección ofrecida. La página muestra el enlace GET de la Action, sus campos y `actions.json`. La API existe mientras el servidor Codespaces siga encendido; no constituye un despliegue permanente.

**Limitación deliberada de seguridad:** el programa exige que el propietario del negocio firme las ventas. La demo utiliza una wallet local de prueba distinta de Phantom, por lo que no debe presentarse como una compra abierta a cualquier wallet. No solicitamos a los usuarios desactivar sus alertas de seguridad.

## Guardar la evidencia

Solo después de ver `VERIFICACIÓN APROBADA`:

```bash
git add evidencias/resultado.json
git commit -m "Evidencia de venta rápida con Solana Actions"
git push origin main
```

La carpeta [evidencias](./evidencias/README.md) contendrá la firma, la dirección de la venta PDA y enlaces para comprobar el registro en Solana Explorer.

## Entrega a WayLearn

- Taller: **Solana Actions y Blinks**
- Nombre del proyecto: **Venta Rápida — Viajes Blink Demo**
- Repositorio público: <https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App>
- Carpeta del taller: <https://github.com/arcosmedinadiegoarmando-collab/Registro-Ventas-Solana-App/tree/main/workshops/venta-rapida-blink>
- Dirección Devnet: **Program ID del registro de ventas (Anchor)** `H5MRzA9kNFVDL7Fwdmaf5iHyXauhZBYgTqisHufYWuTe`; la venta PDA real se documentará en `resultado.json`.
- Formulario: <https://airtable.com/appqcPkgPHDB6fyz7/pag7ZGotnrKpFosfc/form>

**Alcance:** API Action y transacción sobre el programa existente. Para un Blink público que funcione de forma permanente se necesitaría hospedar el servidor en un dominio HTTPS estable y proporcionar una experiencia de wallet apropiada. No describimos la prueba local como un Blink público operativo.

La entrega depende de la revisión de WayLearn. Plazo ampliado comunicado: **1 de diciembre de 2026, 11:59 p. m. CDMX**.

## Fuente técnica

- [Solana: Actions and Blinks](https://solana.com/developers/docs/tools/actions)
- Taller 5 de WayLearn, Solana Workshop Week.
