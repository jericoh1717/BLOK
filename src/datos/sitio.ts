/*
  Datos generales del sitio, en un solo lugar.
  Encabezado, pie de página y <head> leen de aquí.
*/

export const sitio = {
  nombre: "BLOCK",
  descripcion: "Innovación y recreación sin límites.",
  correo: "jericoh1717@gmail.com",
  pie: "BLOCK · Estudio de diseño · Quito",
  animacion: "marcada" as "ninguna" | "sutil" | "marcada",
};

/*
  Tipo de menú:
  - "barra": enlaces siempre visibles.
  - "desplegable": botón Menú en celular y tablet.
  - "desplegable-siempre": botón Menú en todas las pantallas.
*/

export const encabezado = {
  menu: "barra" as "barra" | "desplegable" | "desplegable-siempre",
  fijo: true,
};

/* Menú principal */
export const menu: { texto: string; href: string }[] = [
  { texto: "Estudio", href: "#estudio" },
  { texto: "Servicios", href: "#servicios" },
  { texto: "Contacto", href: "#contacto" },
];

/* Redes sociales */
export const redes: { nombre: string; href: string }[] = [];
