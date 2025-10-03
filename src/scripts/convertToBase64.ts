import * as fs from 'fs';
import * as path from 'path';

// 1️⃣ Definir la ruta de la imagen (relativa a este archivo)
const imagePath = path.join(__dirname, '../assets/img/selloamalla.png');

// 2️⃣ Leer el archivo en modo binario
const imageBuffer = fs.readFileSync(imagePath);

// 3️⃣ Convertir a Base64
const base64Image = imageBuffer.toString('base64');

console.log(base64Image);

// 4️⃣ (Opcional) Guardar la cadena Base64 en un archivo de texto
fs.writeFileSync(path.join(__dirname, 'selloamalla_base64.txt'), base64Image);
console.log('✅ Base64 generado y guardado en selloamalla_base64.txt');
