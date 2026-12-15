// ─────────────────────────────────────────────────────────────────────
// TIERRA Y CAMPO — CATÁLOGO DE PRODUCTOS
// ─────────────────────────────────────────────────────────────────────
// CAMPOS POR PRODUCTO:
//
//   price_kg      → precio por kilogramo (obligatorio)
//   price_pieza   → precio por pieza para HOGAR (null = no aplica)
//   bulto_nombre  → cómo se llama el bulto: 'Bulto', 'Reja', 'Costal', etc.
//   bulto_kg      → cuántos kg tiene un bulto/reja
//   price_bulto   → precio por bulto (ustedes lo calculan)
//                   null = no se vende por bulto
// ─────────────────────────────────────────────────────────────────────

export const PRODUCTOS = [

  // ── FRUTAS ──────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'Limones Frescos',
    imagen: '/productos/limones.jpg',
    categoria: 'Frutas',
    description: 'Jugosos y aromáticos, cultivados en tierras chiapanecas.',
    emoji: '🍋',
    price_kg: 15,             // precio neto definido por el dueño (costo $14/kg)
    price_pieza: null,
    bulto_nombre: 'Reja',
    bulto_kg: 20,
    price_bulto: null,        // sin precio real todavía
    activo: true,
  },
  {
    id: 2,
    name: 'Piñas Dulces',
    imagen: '/productos/pinas.jpg',
    categoria: 'Frutas',
    description: 'Maduras y dulces del Soconusco. Cada pieza pesa aprox. 1.5 kg.',
    emoji: '🍍',
    price_kg: null,           // se vende SOLO por pieza
    price_pieza: 47,          // costo $35/pieza + 25% de margen sobre la venta
    solo_pieza: true,         // ← solo se ofrece por pieza
    bulto_nombre: 'Bulto',
    bulto_kg: 18,
    price_bulto: null,
    activo: true,
  },
  {
    id: 3,
    name: 'Plátanos Macho',
    imagen: '/productos/platanos.jpg',
    categoria: 'Frutas',
    description: 'Grandes y maduros. Ideales para freír u hornear.',
    emoji: '🍌',
    price_kg: 20,
    price_pieza: 5,
    bulto_nombre: 'Bulto',
    bulto_kg: 25,
    price_bulto: 450,
    activo: false,            // precio de ejemplo, activar cuando haya precio real
  },
  {
    id: 4,
    name: 'Aguacates Hass',
    imagen: '/productos/aguacates.jpg',
    categoria: 'Frutas',
    description: 'Cremosos y nutritivos. Perfectos para guacamole.',
    emoji: '🥑',
    price_kg: 56,             // costo $42/kg + 25% de margen sobre la venta
    price_pieza: null,
    bulto_nombre: 'Reja',
    bulto_kg: 10,
    price_bulto: null,        // sin precio real todavía
    activo: true,
  },
  {
    id: 5,
    name: 'Chiles Serranos',
    imagen: '/productos/chiles-serranos.jpg',
    categoria: 'Chiles y Semillas',
    description: 'Frescos y picosos. Dan el toque perfecto a tus platillos.',
    emoji: '🌶️',
    price_kg: 15,
    price_pieza: null,
    bulto_nombre: 'Bulto',
    bulto_kg: 10,
    price_bulto: 130,
    activo: false,            // precio de ejemplo
  },
  {
    id: 6,
    name: 'Tomates Rojos',
    imagen: '/productos/tomates.jpg',
    categoria: 'Verduras',
    description: 'Jugosos y dulces para salsas, ensaladas y guisos.',
    emoji: '🍅',
    price_kg: 18,
    price_pieza: 4,
    bulto_nombre: 'Reja',
    bulto_kg: 20,
    price_bulto: 320,
    activo: false,            // precio de ejemplo
  },

  // ── AGREGA MÁS PRODUCTOS AQUÍ ────────────────────────────────────────
  // precio de venta = costo ÷ 0.75  (margen de 25% sobre la venta)
  // { id: 7, name: 'Nombre', categoria: 'Verduras', description: '...', emoji: '🥕',
  //   price_kg: 20, price_pieza: null,
  //   bulto_nombre: 'Bulto', bulto_kg: 15, price_bulto: null,
  //   activo: true },
  // Para vender SOLO por pieza: price_kg: null, price_pieza: 47, solo_pieza: true

];

// ─────────────────────────────────────────────────────────────────────
// ENVÍO
// ─────────────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────────────
// COLONIAS DONDE ENTREGAMOS
// ─────────────────────────────────────────────────────────────────────
// Agrega o quita colonias de esta lista (entre comillas y separadas por coma).
// Si el cliente no encuentra la suya, elige 'Otra colonia' y tú confirmas por WhatsApp.
export const COLONIAS_ENTREGA = [
  'Albania Alta',
  'Albania Baja',
  'Canteras',
  'Las Delicias',
  'Luis Donaldo Colosio',
  'Mirador',
  'Miravalle',
  'Niño de Atocha',
  'Paraíso',
  'Pedregal',
  'Pomarrosa',
  'Potinaspak',
  'Rosario Poniente',
  'San Jorge',
  'Shanka',
  'Villa San Marcos',
  // 'Agrega otra colonia aquí',
];
export const OTRA_COLONIA = 'Otra colonia';

// ─────────────────────────────────────────────────────────────────────
// CATEGORÍAS DE LA TIENDA (el nombre debe coincidir con 'categoria' del producto)
// ─────────────────────────────────────────────────────────────────────
export const CATEGORIAS = [
  { nombre: 'Frutas',            icono: '🍊', imagen: '/categorias/frutas.jpg' },
  { nombre: 'Verduras',          icono: '🥦', imagen: '/categorias/verduras.jpg' },
  { nombre: 'Chiles y Semillas', icono: '🌶️', imagen: '/categorias/chiles-y-semillas.jpg' },
  { nombre: 'Bebidas',           icono: '🥤', imagen: '/categorias/bebidas.jpg' },
  { nombre: 'Abarrotes',         icono: '🛒', imagen: '/categorias/abarrotes.jpg' },
  { nombre: 'Frutos secos',      icono: '🥜', imagen: '/categorias/frutos-secos.jpg' },
];

// ─────────────────────────────────────────────────────────────────────
// MÓDULO NEGOCIOS
// ─────────────────────────────────────────────────────────────────────
export const MIN_KG_NEGOCIO = 5;    // mínimo de compra por kilo para negocios

// Precio de un bulto/reja: usa price_bulto si lo pones; si no, lo calcula
// como bulto_kg × price_kg (sin descuento). Si no hay bulto_kg, no hay opción de bulto.
export function precioBultoProducto(p) {
  if (p.price_bulto) return p.price_bulto;
  if (p.bulto_kg && p.price_kg) return Math.round(p.bulto_kg * p.price_kg);
  return null;
}

export const ENVIO = {
  costo: 70,          // costo de envío en pedidos menores a gratisDesde
  gratisDesde: 800,   // envío gratis a partir de este monto
};

// ─────────────────────────────────────────────────────────────────────
// DESCUENTOS POR PERFIL
// ─────────────────────────────────────────────────────────────────────
export const DESCUENTOS = {
  hogar:       1.00,
  restaurante: 1.00,   // sin descuento para negocios por ahora
  bar:         1.00,
  verduleria:  1.00,
  negocio:     1.00,
};

// ─────────────────────────────────────────────────────────────────────
// PERFILES DE COMPRADORES
// ─────────────────────────────────────────────────────────────────────
export const PERFILES = [
  { id: 'hogar',       emoji: '🏠', label: 'Hogar',       desc: 'Compras para tu familia y despensa personal' },
  { id: 'restaurante', emoji: '🍴', label: 'Restaurante',  desc: 'Abastecimiento para tu cocina profesional' },
  { id: 'bar',         emoji: '🍹', label: 'Bar & Palapa', desc: 'Frutas y vegetales para tus bebidas y platillos' },
  { id: 'verduleria',  emoji: '🥦', label: 'Verdulería',   desc: 'Compra al mayoreo para tu punto de venta' },
  { id: 'negocio',     emoji: '🏪', label: 'Otro Negocio', desc: 'Tiendas, hoteles, caterings y más' },
];
