# Cache simple en memoria
El proposito de realizar este mini proyecto es para entender de una mejor manera cuales son los casos de uso de de tecnologias como redis o caches distribuidos.

### Problema que resuelve
El principal problema de las bases de datos esque para acceder a un recurso hay que hacer una peticion cada que se necesite dicho recurso, los caches propones almacenar datos de las consultas para que si se necesiten esten a la mano sin necesidad de realizar otra consulta, asi ahorrando recursos que se gastarian si se llegara a hacer la consulta.

## Redis
Redis es un almacen de datos en memoria, la manera en la que trabaja es por capas de cache

### Ventajas de almacenamiento en cache
* Mejora el rendimienito de las aplicaciones 
* Reduccion del uso de la base de datos y los costos
* Rendimienot predecible y escalable

### Tipos de almacenamiento en cache
Hay 3 tipos de almacenamiento en cache:

* <strong>Cache-aside:</strong> este tipo de cache maneja grandes tipos de datos. Usualmente se situa fuera de la aplicacion para despues conectarla con la memoria cache o con la base de datos
![Imagen de los tipos de caches](image.png)
* <strong>Cache de lectura/escritura:</strong> este tipo de cache la aplicacion se encarga de mantener tanto el cache como la base de datos actualizadas, los datos primero se escriben dentro de la memoria cache y despues en la base de datos
![Imagen de los tipos de caches](image-1.png)
* <strong>Cache de escritura asincrona:</strong> en este tipo los datos se escriben dentro de la memoria cache, una vez se confirma la operacion, la memoria cache se encarga de que se escriban dentro de la base de datos
![Imagen de los tipos de caches](image-2.png)

## TTL (Time To Live)
El TTL se refiere al tiempo de "vida" de un elemento debe de existir o los saltos que dara antes de ser desechado. El principal problema de los datos esque si no se actualizan, el usuario mantendra una version vieja de los datos. 
<br>
El usar caches TTL permite la consistencia de los datos actualizados.
<br>
Los caches deberian de ser invalidados cuando:
<br>
* <strong>Actualizacion de datos criticos:</strong> cuando los datos cambian y se requiere que el usuario vea los datos de inmediato
* <strong>Modificacion de configuraciones:</strong> cambios en registros DNS (configuraciones de servidores)
* <strong>Estrategia de write-through:</strong> cada vez que se escriba o actualize un dato en la base de datos