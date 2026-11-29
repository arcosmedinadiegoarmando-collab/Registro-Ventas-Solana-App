import { readFileSync } from 'node:fs';
const metadata = JSON.parse(readFileSync('metadata/metadata.json', 'utf8'));
const svg = readFileSync('assets/pasaporte-viajero.svg', 'utf8');
for(const campo of ['name', 'description', 'image']) {
  if(!metadata[campo]) throw new Error(`Falta ${campo} en metadata.json`);
}
if (!metadata.image.startsWith('https://raw.githubusercontent.com/')) throw new Error('La imagen debe ser pública.');
if (!svg.includes('<svg') || !svg.includes('</svg>')) throw new Error('SVG incompleto.');
console.log('ARCHIVOS CORRECTOS: metadata, imagen SVG, nombre y URL de GitHub.');
console.log('Esto NO comprueba que el NFT ya esté emitido.');
