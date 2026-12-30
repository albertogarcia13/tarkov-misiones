# Tarkov: misiones por mapa

Muestra tus misiones activas de Escape from Tarkov ordenadas por el mapa donde se hacen de verdad, también las que en el juego ponen "Any location". Lee los logs del juego en tu PC, así que no hay que apuntar las misiones a mano.

Proyecto de aficionado. No es oficial ni tiene relación con Battlestate Games.

## Qué hace

- **Mapas:** cuántas misiones tienes en cada mapa y un plano con los puntos que te faltan, con fotos y guía de la wiki.
- **Qué llevar:** en cada misión y en cada mapa, lo que tienes que meter en la raid: marcadores, objetos que hay que esconder, llaves y armas o ropa concretas.
- **Quest lines:** las misiones de cada trader, con las hechas, las activas y las bloqueadas.
- **Items:** qué objetos guardar para tus misiones, cuántos y si tienen que ser FIR.
- Separa PvP, PvE y PvP de temporada, y detecta cuándo has empezado de cero.

## Cómo se usa

Necesitas Windows. No hay que instalar nada.

1. Descarga el proyecto (**Code → Download ZIP**) y descomprímelo.
2. Abre `Abrir misiones v3.cmd`. La primera vez tarda un poco en leer los logs.
3. Se abre la web en tu navegador. Deja abierta la ventana negra mientras la uses.

Windows puede avisar de que el archivo viene de internet. Todo el código es texto y puedes leerlo antes de abrirlo.

### Si no encuentra los logs

Crea un archivo `ruta-logs.txt` dentro de la carpeta `datos` con la ruta de la carpeta `Logs` del juego, por ejemplo:

```text
D:\Juegos\Escape from Tarkov\Logs
```

Después cierra la ventana negra y vuelve a abrir el programa.

## Qué no puede saber

Los logs dicen cuándo empiezas, completas o fallas una misión, pero no lo que llevas hecho dentro ni lo que tienes en el alijo. Eso se marca a mano. Si has borrado logs o juegas en varios PC, faltarán misiones: búscalas en Quest lines y márcalas.

¿Quieres saber cómo funciona por dentro? Está en [COMO-FUNCIONA.md](COMO-FUNCIONA.md).

## Privacidad

- Solo lee los archivos de log. No toca el juego, su memoria ni su conexión.
- La web solo se abre en tu PC (`localhost`). Tus logs y tus marcas no se envían a ningún sitio.
- Se conecta a tarkov.dev, GitHub y la wiki para descargar misiones, planos y fotos.
- Lo que guarda queda en la carpeta `datos`. No la compartas: lleva tus marcas y el ID de tu personaje.

Úsalo bajo tu responsabilidad: no hay ninguna garantía de lo que Battlestate opine de herramientas de terceros.

## De dónde salen los datos

- Misiones, objetos y definición de los mapas: [tarkov.dev](https://tarkov.dev). `mapas-copia.json` viene de [tarkov-dev](https://github.com/the-hideout/tarkov-dev), con licencia MIT (ver `LICENCIAS-TERCEROS.txt`).
- Planos: [tarkov-dev-svg-maps](https://github.com/the-hideout/tarkov-dev-svg-maps), de Shebuka y colaboradores, CC BY-NC-SA 4.0, y tarkov.dev.
- Fotos y guías: [Escape from Tarkov Wiki](https://escapefromtarkov.fandom.com), CC BY-NC-SA.

Los planos y las fotos no van incluidos: se cargan de su web al usarlos. Sus licencias no permiten uso comercial.

Escape from Tarkov y su contenido pertenecen a Battlestate Games.
