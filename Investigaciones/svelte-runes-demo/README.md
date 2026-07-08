# Demo tecnica: Reactividad de Svelte 5 (Runes) sin Virtual DOM

**Curso:** ISW-521 Programacion en Ambiente Web I · UTN Sede San Carlos
**Estudiante:** [Nombre completo aqui]
**Tema asignado:** Svelte

## Descripcion tecnica breve

Svelte es un framework de UI que traslada el trabajo de un framework
tradicional (React, Vue) del *runtime* del navegador al *tiempo de
compilacion*. En lugar de enviar una libreria que arma y compara un Virtual
DOM en cada actualizacion, Svelte compila los componentes `.svelte` a
JavaScript imperativo que actualiza directamente los nodos exactos del DOM
que cambiaron.

Esta demo usa **Svelte 5 y su sistema de Runes** (`$state`, `$derived`,
`$props`, `$effect`) para construir un carrito de compras con:

- Estado reactivo compartido **fuera de un componente** (`cart.svelte.js`),
  algo que en React exige Context API, un store externo (Zustand/Redux) o
  prop drilling.
- Valores derivados (`$derived`) que se recalculan automaticamente sin un
  arreglo de dependencias declarado a mano.
- Un `$effect` que solo se dispara cuando cambia el total, para visualizar
  que la actualizacion es quirurgica y no un re-render del arbol completo.
- Validaciones con errores controlados (cantidad negativa, IVA fuera de
  rango) para mostrar manejo de errores en la UI.

## Instalacion y ejecucion

Requisitos: Node.js 18+ y npm.

```bash
git clone <URL-de-este-repositorio>
cd svelte-runes-demo
npm install
npm run dev
```

Abrir la URL que imprime Vite en la terminal (por defecto
`http://localhost:5173`).

Para generar la build de produccion:

```bash
npm run build
npm run preview
```

## Estructura del proyecto

```
svelte-runes-demo/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.js              # Punto de entrada (mount de Svelte 5)
│   ├── App.svelte           # Componente raiz
│   ├── app.css              # Estilos globales
│   └── lib/
│       ├── cart.svelte.js   # Estado reactivo compartido (runes fuera de componentes)
│       ├── Cart.svelte      # Composicion del carrito + manejo de errores
│       ├── CartItem.svelte  # Fila individual del carrito
│       └── UpdateLog.svelte # Visualiza la reactividad fina via $effect
```

## Modificaciones sugeridas para practicar la demo en vivo

Estos son cambios pequenos y acotados, del tipo que el docente puede pedir
durante la interrupcion de la demo o el Q&A:

1. **Cambiar una variable:** modificar el IVA inicial en `cart.svelte.js`
   (`let taxRate = $state(0.13)`) y observar como se recalculan `tax` y
   `total` sin tocar ningun componente.
2. **Agregar un parametro a una funcion existente:** anadir un descuento
   porcentual opcional a `cart.addItem(newItem, discount = 0)` y aplicarlo
   en el calculo de `subtotal`.
3. **Capturar un caso de error:** desde la consola del navegador, llamar
   `cart.updateQuantity(1, -5)` y mostrar como el `try/catch` en
   `Cart.svelte` atrapa el error y lo muestra en pantalla en vez de romper
   la aplicacion.

## Por que Svelte y no otra alternativa (resumen)

Ver la investigacion completa (`INVESTIGACION.md` / diapositivas) para el
detalle de arquitectura interna, comparativa con React y estado de
adopcion en la industria.
