function generarCatalogo(juegos) {
  const encabezado = `CATÁLOGO DE JUEGOS DE MESA\n--------------------------\nCantidad de juegos: ${juegos.length}\n\n`;

  const listaJuegos = juegos.map((juego, index) => {
    const categoriasTexto = juego.categorias.join(", ");
    const estado = juego.disponible ? "Disponible" : "No disponible";

    return `${index + 1}. ${juego.titulo}
  Editorial y año: ${juego.editorial} (${juego.anio})
  Participantes: ${juego.jugadoresMin} a ${juego.jugadoresMax}
  Categorías: ${categoriasTexto}
  Estado: ${estado}\n`;
  });

  return encabezado + listaJuegos.join("\n");
}

module.exports = {
  generarCatalogo,
};
