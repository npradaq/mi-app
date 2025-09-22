Documentación Parcial

La arquitectura no cambió mucho con respecto al preparcial. Se hicieron unos cambios en el contexto de autores para incluir una nueva lista de autores favoritos, como las funciones para añadir el autor a la lista y comprobar que un autor estuviera en esa lista. A la hora de mostrar los autores se añadió un boton que permite agregar o quitar al autor de la lista de autores favoritos y, dependiendo de si el autor está en la lista, cambia el color del boton para agregar.
Por otro lado, se hizo una nueva page para mostrar los autores favoritos de manera igual que se mostraba los todos los autores. Lo unico que cambia es la lista de autores que se renderiza. También, hubo cambios pequeños en el header para poder llegar a la nueva pagina de autores favoritos.

Se desarrolló la opción de pruebas unitarias:
Se puede encontrar las pruebas en la carpeta tests. Las pruebas están en el archivo CrearPage.test.tsx. 

Se puede valir la prueba corriendo los siguientes comandos en consola:

$ npx jest -c jest.config.cjs --clearCache
$ npm run test

Instrucciones para correr la app:
- Si se desea correr la aplicación con los datos del backend es necesario correr el docker
- Depués se debe correr el siguiente comando en consola $npm run dev
- Así la pagina debería visualizarse en http://localhost:3000/