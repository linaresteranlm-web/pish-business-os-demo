# Fix 2.8.1.1 — Demo Ready Floating Controls

## Problema

Cuando el panel `Demo Ready` se ocultaba, el botón pequeño dejaba de estar
flotante y pasaba a participar en el grid principal de `.ped-shell`.

Eso provocaba:

- sidebar expandido o desplazado;
- contenido principal movido a una columna implícita;
- módulos visibles detrás del sidebar;
- botón pequeño apareciendo en la parte superior izquierda.

## Causa

La regla global:

```css
.ped-shell button {
  position: relative;
}
```

tenía mayor especificidad que:

```css
.pdr-reopen {
  position: fixed;
}
```

## Solución

- Se fuerza `position: fixed !important` únicamente para los controles
  flotantes directos de la landing y la demo.
- Se definen `inset`, `z-index`, tamaño y ubicación explícitos.
- Se evita que entren en el grid.
- El observador automático ya no usa el selector genérico `footer`.
- Se reserva espacio en el footer para que el botón no tape información.
