# Cómo funciona por dentro

En corto: un programa pequeño en tu PC lee los logs del juego, los junta con los datos públicos de tarkov.dev y te lo enseña todo en una web que solo se abre en tu ordenador.

## Qué pasa al abrirlo

1. `Abrir misiones v3.cmd` arranca `servidor.ps1` con el PowerShell que ya trae Windows.
2. El programa busca la carpeta `Logs` de Tarkov.
3. Lee los logs. La primera vez los lee todos y tarda un poco; después, solo las sesiones nuevas y las dos últimas.
4. Abre `http://localhost:8780` en tu navegador. `localhost` es tu propio PC: nadie entra desde fuera.
5. Mientras la ventana negra esté abierta, la web vuelve a mirar los logs cada 10 segundos.

Si cierras la ventana negra, se apaga. No pierdes nada: al abrirlo otra vez, recupera lo que se haya apuntado mientras tanto.

## Cómo sabe dónde está Tarkov

Prueba estos sitios en orden y se queda con el primero que exista:

1. La ruta que hayas escrito en `datos/ruta-logs.txt`, si existe.
2. La carpeta de instalación que Windows tiene apuntada en el registro.
3. Las carpetas típicas de cada disco: `tarkov`, `Battlestate Games\EFT` y `Battlestate Games\Escape from Tarkov`.

Con la versión de Steam no se ha probado. Si no la encuentra, usa `ruta-logs.txt`.

## Qué lee de los logs

El juego crea una carpeta por sesión. De cada una se miran dos tipos de archivo:

| Archivo | Qué se saca |
|---|---|
| `application` | Si jugabas PvP, PvE o PvP de temporada, y con qué personaje |
| `push-notifications` | Los avisos de misión iniciada, completada o fallada |

Una misión iniciada que no se ha completado ni fallado es una misión activa.

Los logs **no** dicen qué objetivos llevas hechos ni qué tienes en el alijo. Por eso eso se marca a mano.

## Cómo detecta que has empezado de cero

Mira si, en menos de tres días, vuelves a empezar al menos cuatro misiones que ya tenías hechas y si son una buena parte (el 40 %) de las que empiezas. También cuenta como reinicio que cambie el personaje de ese modo. Todo lo anterior se ignora.

Si se equivoca, pulsa **Cambiar** arriba en la web y pon tú la fecha.

## Quién manda, el juego o tus correcciones

Lo más reciente. Una corrección tuya vale hasta que el juego apunte algo más nuevo sobre esa misión.

## Qué se descarga de internet

| De dónde | Qué | Cuándo |
|---|---|---|
| json.tarkov.dev | Misiones, objetos, mapas y traders | Si la copia guardada tiene más de 12 horas |
| GitHub (tarkov-dev) | Cómo encajan los puntos en cada plano | Si la copia guardada tiene más de 24 horas |
| tarkov.dev | Planos e iconos | Al verlos en la web |
| Wiki de Escape from Tarkov | Guía y fotos | Al abrir una misión |

Por eso, si lo abres al día siguiente, la ventana negra vuelve a descargar cosas: así te llegan los cambios de los parches. Cada modo de juego tiene sus datos y se bajan la primera vez que entras en él.

Sin internet usa la última copia: la lista funciona, pero los planos, los iconos y las fotos pueden no verse.

Son solo descargas. Tus logs y tus marcas no se envían, aunque esas webs ven tu conexión, como cuando visitas cualquier página.

## La carpeta `datos`

El programa la crea la primera vez que lo abres.

| Archivo | Qué guarda | ¿Se puede borrar? |
|---|---|---|
| `correcciones.json` | Todo lo que marcas a mano | **No, o pierdes tus marcas** |
| `cache-logs.txt` | Resumen de los logs ya leídos, con el ID de tu personaje | Sí, se rehace desde los logs |
| `mapas.json` y los `pve-`, `pvp-season-` y `regular-` | Lo descargado de internet | Sí, se vuelve a bajar |
| `ruta-logs.txt` | La ruta de los logs, solo si la creas tú | Sí, si la encuentra solo |

No la compartas ni la subas a GitHub. El `.gitignore` ya la deja fuera.

Si algún día borras los logs del juego, conserva `cache-logs.txt`: será lo único que quede de esas sesiones. Solo sirve mientras la carpeta de los logs siga en la misma ruta.

## Qué hace cada archivo

| Archivo | Para qué |
|---|---|
| `Abrir misiones v3.cmd` | Lo que abres tú |
| `servidor.ps1` | Busca y lee los logs, descarga los datos y guarda tus marcas |
| `logica.js` | Decide qué misiones tienes, en qué mapa van y qué objetos guardar |
| `mapas.js` | Los planos con sus puntos, las guías y las fotos |
| `index.html` | La web que ves |
| `mapas-copia.json` | Copia de los datos de los mapas, por si falla la descarga |
