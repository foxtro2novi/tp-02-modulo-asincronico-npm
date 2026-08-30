const path = require("node:path");
const picocolors = require("picocolors");
const { leerJson, escribirTexto } = require("./archivos.js");
const { generarCatalogo } = require("./juegos.js");

// Construcción de rutas seguras subiendo un nivel ("..") desde src/
const rutaEntrada = path.join(__dirname, "..", "datos", "juegos-rotos.json");
const rutaSalida = path.join(__dirname, "..", "salida", "catalogo-juegos.txt");

async function main() {
  try {
    // 1. Esperar la lectura del JSON
    const juegos = await leerJson(rutaEntrada);
    
    // 2. Generar el catálogo formateado
    const reporte = generarCatalogo(juegos);
    
    // 3. Esperar la escritura del resultado en el disco
    await escribirTexto(rutaSalida, reporte);
    
    // 4. Mostrar el resultado y el mensaje de éxito coloreado
    console.log(reporte);
    console.log(picocolors.green("\n¡El catálogo se generó y guardó con éxito en la carpeta salida!"));
    
  } catch (error) {
    // 5. Manejar fallos y cambiar el código de salida
    console.error(picocolors.red(`\nOcurrió un error en la aplicación: ${error.message}`));
    process.exitCode = 1;
  }
}

// Ejecutar la función coordinadora
main();
