# 🪴 TP Mercadolite 2026

- [Link al enunciado de maquetado](https://docs.google.com/document/d/12sMadFKU9NkxyE3aR1CC8YF6WBvQPWcIGykCeBm-bSs/edit?usp=sharing)
- [Link al enunciado de Pelela](https://docs.google.com/document/d/1dGWeJ6XEJGZ9xDCNIkDLswoye5wBGW5IZP0zC2kIIUA/edit?tab=t.0#heading=h.cwt8ykvvsbpg)

## 🚀 Cómo ejecutarlo

> **Nota sobre Node.js:** Ejecutá `nvm install` y `nvm use` antes de continuar.
> Estos comandos instalan y seleccionan Node.js según lo indicado en `.nvmrc`.

1. **Instalar las dependencias:**

Este proyecto utiliza `pnpm` como gestor de paquetes. Para instalar todo lo necesario, ejecutá:

```bash
pnpm install
```

2. **Levantar el servidor de desarrollo:**

Una vez instaladas las dependencias, arrancá el entorno con:

```bash
pnpm dev
```

## 🔔 Demo

![demo](./video/demo-ok-3.gif)

## Páginas

### Base

Es una página muy sencilla que permite detectar si hay un usuario registrado en el usuarioService. En caso negativo redirige a la página de Login y en caso positivo navegamo hacia el catálogo de productos.

### Login

- tiene un binding para el nombre del usuario
- y el click asociado a un método que **guarda en un singleton el nombre del usuario**: usuarioService tiene información global
- si falta el usuario no dejamos avanzar al catálogo, mostramos un toast porque no estamos en un formulario. Si a futuro la página de login se expande a tener usuario y password deberíamos considerar tener validaciones específicas por campo. Por ahora nos alcanza
- si todo está bien, al final navegamos mediante el router de Pelela al catálogo

### Catálogo / Home

- tenemos un header compartido con la página "Mis pedidos" que muestra el logo de la empresa, un input para disparar la búsqueda de productos y un link a "Mis pedidos", por eso tenemos un componente aparte para eso: `<header-busqeda>` al que le pasamos
 - un texto que tiene un binding bidireccional padre/hijo (queremos enterarnos cuando cambia para actualizar la búsqueda)
 - y una función que es la que sabe buscar, en este caso productos del catálogo. El truco que usamos es en definir un getter que internamente llama a filtrarProductos (`this` queda bindeado cuando se define el getter)
- fuera del header tenemos dos dropdowns o combos donde podemos seleccionar el filtro por categoría y el criterio de ordenamiento. Recordemos que el dropdown necesita definir 1. la lista de opciones y 2. tener un bind-value para saber qué opción es la seleccionada
- la búsqueda se dispara 1. cuando el usuario aprieta Enter en el texto de búsqueda del header, 2. cuando cambia la selección de la categoría o bien 3. cuando cambia la selección del criterio de ordenamiento
- el resultado que se obtiene es una lista de cards que se recorre con un foreach y se delega en otro componente común: producto-card, que tiene un único prop: el producto (el binding es one-way del padre al hijo porque no nos interesa escuchar cambios)

### Detalle de producto

- tenemos un header propio para navegar hacia atrás
- hay un componente que sabe mostrar la cantidad de estrellas (`calificacion`), generando una lista. Para 3 estrellas se termina armando esta lista: ['★','★','★','☆','☆']. El css solo le pone el color naranja (accent-color)
- el resto de la página permite ver cómo el binding resuelve de forma elegante mucha información que de otra manera sería engorroso tener que asociar con diferentes eventos, como la carga del producto...
- ...operación que ocurre de manera asincrónica en el initialize, porque al navegar recibimos el id y tenemos que pedirle al productoRepository que nos de toda la información del producto
- como trabajo futuro, habría que atrapar el caso borde en el que Number(id) nos diera `NaN` (un valor inválido), mostrando un toast
- decisiones de diseño: fíjense qué responsabilidades resuelve el producto: calcular el precio normal, el descuento, el porcentaje, mientras que el modelo de la vista sabe formatear a dinero el precio normal y el descuento, o utilizar decimales para los porcentajes
- las reseñas se obtienen de otro for-each y reutilizamos la calificación con sus estrellas solamente, para lo cual pasamos un prop que permite indicar que no queremos mostrar el número del promedio de calificaciones (`mostrarCalificacion`)

### Hacer pedido

- aquí implementamos un formulario como el ejemplo de la ruleta, con validadores específicos por cada campo (que es un approach con una mucho mejor UX que la variante con toast)
- por otra parte para mostrar un borde rojo en el campo, Pelela no tiene por el momento una mejor opción que tener `nombreClass`, `direccionClass` para indicar si dejamos en blanco la clase o usamos `field-error` que en el css aplica un border de 1 píxel sólido en rojo. Igualmente delegamos en una función general llamada `clasePara`
- al confirmar pedido nuevamente delegamos en el usuarioService el guardado del pedido y navegamos hacia la página de `Mis Pedidos`. En caso de haber errores frenamos tanto la navegación como el guardado
- un detalle de implementación: usamos un JSON para mostrar valores amigables en el combo/dropdown de método de entrega: se visualiza 'Entrega a domicilio' e internamente la opción seleccionada es un objeto: `{ valor: 'domicilio', descripcion: ... }`, por eso antes de validar elegimos el valor seleccionado y lo aplicamos al pedido

### Backend

El producto-repository simula las llamadas a un backend asincrónico (como lo haríamos con fetch o axios), solo que por simplicidad lo resolvimos dentro de este mismo repo.