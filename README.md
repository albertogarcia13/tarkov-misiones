# Tarkov: misiones por mapa

Muestra tus misiones activas de Escape from Tarkov ordenadas por el mapa donde se hacen de verdad, también las que en el juego ponen "Any location". Lee los logs del juego en tu PC, así que no hay que apuntar las misiones a mano.

Proyecto de aficionado. No es oficial ni tiene relación con Battlestate Games.

## Qué hace

- **Mapas:** cuántas misiones tienes en cada mapa y un plano con los puntos que te faltan. Pasa el ratón por un punto y sale la foto del sitio; púlsalo y tienes la guía de la wiki.
- **Qué llevar:** en cada misión y en cada mapa, lo que tienes que meter en la raid: marcadores, objetos que hay que esconder, llaves y armas o ropa concretas.
- **Quest lines:** las misiones de cada trader, con las hechas, las activas y las bloqueadas.
- **Items:** qué objetos guardar para tus misiones, cuántos y si tienen que ser FIR.
- Separa PvP, PvE y PvP de temporada, y detecta cuándo has empezado de cero.

## Cómo se usa

Necesitas Windows y tener Tarkov en ese PC. No hay que instalar nada.

### La primera vez

1. **Descárgalo.** En esta página, arriba, pulsa el botón verde **Code** y luego **Download ZIP**.
2. **Descomprímelo.** Clic derecho en el ZIP → **Extraer todo**. No lo abras desde dentro del ZIP: no funcionará.
3. **Ponlo donde quieras dejarlo**, por ejemplo en `Documentos`. Ahí se guardará lo que marques.
4. **Abre `Abrir misiones v3.cmd`** con doble clic. Puede que Windows no te enseñe el `.cmd` del final.
5. **Espera.** Sale una ventana negra que lee los logs y después se abre la web sola en tu navegador.

Si Windows avisa de que el archivo viene de internet, es normal en algo descargado que no está firmado. Todo el código es texto y puedes leerlo antes. Si decides seguir, pulsa **Ejecutar**, o **Más información → Ejecutar de todas formas**.

**No abras `index.html`:** es una pieza del programa y sola no funciona.

### Cada día

- Abre `Abrir misiones v3.cmd` y **deja abierta la ventana negra** mientras uses la web. Para apagarlo, ciérrala.
- Puedes jugar con la web abierta: cuando aceptas o completas una misión, se actualiza sola en unos segundos.
- Lo que hagas a mitad de una misión no se apunta solo. Tacha tú los objetivos.
- Si una misión sale mal, cámbiala con **Activa**, **Hecha** o **No la tengo**.
- Para tenerlo a mano, crea un acceso directo del `.cmd` en el escritorio. No muevas el archivo suelto: necesita los demás.

### Para actualizarlo

La web te avisa cuando hay una versión más reciente.

1. Cierra la ventana negra.
2. Descarga el ZIP nuevo y descomprímelo.
3. Copia la carpeta `datos` de la versión vieja a la nueva. **Ahí están tus marcas.**

### Si no encuentra los logs

La ventana negra te lo dirá. La carpeta `datos` aparece sola al abrir el programa por primera vez: crea dentro un archivo `ruta-logs.txt` con la ruta de la carpeta `Logs` del juego, por ejemplo:

```text
D:\Juegos\Escape from Tarkov\Logs
```

Después cierra la ventana negra y vuelve a abrir el programa.

## Qué no puede saber

Los logs dicen cuándo empiezas, completas o fallas una misión, pero no lo que llevas hecho dentro ni lo que tienes en el alijo. Eso se marca a mano. Si has borrado logs o juegas en varios PC, faltarán misiones: búscalas en Quest lines y márcalas.

## Privacidad

**No envía tus logs, tus marcas ni ningún archivo de tu PC.** No hay cuentas ni estadísticas.

- **Qué lee:** los logs de Tarkov y la ruta donde Windows tiene apuntado que está instalado. No toca el juego, su memoria ni su conexión.
- **Qué guarda:** tus marcas, un resumen de los logs con el ID de tu personaje y los datos descargados. Todo queda en la carpeta `datos` de tu PC. No la compartas.
- **Qué consulta en internet:** tarkov.dev, GitHub y la wiki, para descargar misiones, planos, iconos, guías y fotos, y para ver si hay una versión más reciente de este programa.
- **Qué ven esas webs:** tu dirección IP, tu navegador y qué les pides, como cuando visitas cualquier página. Por lo que pides se podría suponer qué misiones llevas, pero no reciben tu nombre, tu personaje ni tus logs.
- La web solo se abre en tu PC (`localhost`).

El detalle, con qué se pide a cada web y cuándo, está en [COMO-FUNCIONA.md](COMO-FUNCIONA.md).

Úsalo bajo tu responsabilidad: no hay ninguna garantía de lo que Battlestate opine de herramientas de terceros.

## De dónde salen los datos

- Misiones, objetos y definición de los mapas: [tarkov.dev](https://tarkov.dev). `mapas-copia.json` viene de [tarkov-dev](https://github.com/the-hideout/tarkov-dev), con licencia MIT (ver `LICENCIAS-TERCEROS.txt`).
- Planos: [tarkov-dev-svg-maps](https://github.com/the-hideout/tarkov-dev-svg-maps), de Shebuka y colaboradores, CC BY-NC-SA 4.0, y tarkov.dev.
- Fotos y guías: [Escape from Tarkov Wiki](https://escapefromtarkov.fandom.com), CC BY-NC-SA.

Los planos y las fotos no van incluidos: se cargan de su web al usarlos. Sus licencias no permiten uso comercial.

Escape from Tarkov y su contenido pertenecen a Battlestate Games.

## Úsalo, cámbialo y mejóralo

El código tiene licencia [MIT](LICENSE): puedes usarlo, modificarlo y compartir tu versión. Solo tienes que mantener el aviso de autor y la licencia.

¿Has encontrado un fallo o tienes una idea? Pulsa **¿Algo está mal?** en la web o abre un **Issue** aquí. Si ya tienes el arreglo, manda un **Pull request**. No subas tu carpeta `datos`: lleva el ID de tu personaje.

La licencia MIT cubre el código de este proyecto. Los datos, planos, fotos e iconos son de sus autores y tienen sus propias condiciones.
