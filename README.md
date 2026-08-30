#Trabajo práctico 02

#Instalacion:
Para  probar el proyecto en tu entorno local, primiero clona el repositorio, luego, abre la terminal posicionada en la carpeta raiz del proyecto y ejecuta el siguiente comandos:
#npm install

esto lee el archivo "package.json" y descargara automaticamente la carpeta "node_modules" con la dependencia "picocolors", la cual es necesaria para la interfaz visual.

#Ejecución:
El proyecto cuenta con comandos configurados para faciliar su uso, en la terminal,puede utilizar:

#npm run check: 
Revisa que la sintaxis de todos los archivos JS (index.js, archivos.js, juegos.js) sea correcta sin llegar a ejecutar la aplicacion.

#npm start: inicia la secuencia principal, lee la base de datos de jeugos, procesa la información, la imprime en consola y automaticamente crea la carpeta "salida/" donde guarda el reporte final en un archivo txt.

#Respueta a las preguntas:
#1. ¿Qué responsabilidad tiene cada módulo?.
Cada archivo tineen su tarea especifica para no mezclar todo, archivos.js se encarga exclusivamente de interactuar con el disco duro, leyendo el JSON y escibiendo el txt fianl, juegos.js es el trenformador, toma los datos crudos y los convierte en un texto presentabl, por último, index.js es el jefe que coordina todo el programan importando las herramientas y decidiendo en que orden se ejecuta cada paso.

#2. ¿Qué diferencia existe entre exportar una función y ejecutarla?.
exportar una función (usando module.exports sin paréntesis) es dejar la herramienta disponible en una caja de herramientas para que otro archivo la agarre y la use cuando la necesite, en cambio, ejecutarla (poniéndole los paréntesis) es encender esa herramienta para que haga su trabajo en ese mismo instante

#3. ¿Qué representa la promesa devuelta por fs.readFile ?.
Representa un compromiso o un "pagaré", le digo a Node que vaya a buscar el archivo al disco duro en segundo plano, y esa promesa significa que en el futuro me va a devolver un resultado  o bien el texto leído si todo salió bien (promesa cumplida), o un error si falló (promesa rechazada)

#4. ¿Por qué await se utiliza dentro de una función async ?.
Usamos await para decirle al programa que haga una pausa en esa línea y espere a que la promesa se resuelva antes de seguir avanzando. JS solo nos deja usar ese "botón de pausa" si previamente le avisamos que estamos dentro de un entorno preparado para manejar tareas en segundo plano, lo cual se hace declarando la función con async.

#5. ¿Qué errores pueden llegar al catch de main ?.
Pueden caer fallos en la cadena de las promesas, ejemplo, que el archivo juegos.json no exista o le haya errado a la ruta , que el archivo tenga errores de sintaxis y JSON.parse no pueda leerlo, o que el sistema no nos dé permisos para crear la carpeta de salida.

#6. ¿Por qué se publican package.json y package-lock.json , pero no node_modules ?.
Porque los archivos package son simplemente una "receta" súper liviana que detalla qué paquetes y versiones exactas necesita el proyecto para funcionar, la carpeta node_modules es donde se descarga todo el código pesado de esos paquetes, si la subimos a GitHub, el repositorio se vuelve gigante al vicio, es mejor subir la receta y que cada uno descargue la carpeta pesada ejecutando npm install.


#7. ¿Para qué se utiliza picocolors y por qué figura en dependencies ?.
Lo usamos para darle onda a la terminal, pintando de verde el mensaje de éxito y de rojo los errores, figura en dependencies porque es un paquete vital para ejecutar el programa, si alguien se descarga el proyecto y no instala esta dependencia, la aplicación se va a romper cuando intente imprimir los colores.  


