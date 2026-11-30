// Textos de la interfaz en español e inglés, y ayudas para traducir productos.
import type { CollectionEntry } from 'astro:content';
import en from './data/en.json';
import productosEn from './data/productos-en.json';
import { CATEGORIAS } from './config';

export type Lang = 'es' | 'en';

export const UI = {
  es: {
    inicio: '/',
    links: [
      { href: '/', texto: 'Inicio' },
      { href: '/catalogo/', texto: 'Catálogo' },
      { href: '/pedidos/', texto: 'Pedidos especiales' },
      { href: '/clientes/', texto: 'Clientes' },
      { href: '/nosotros/', texto: 'Nosotros' },
      { href: '/contacto/', texto: 'Contacto' },
    ],
    otroIdioma: { codigo: 'EN', etiqueta: 'English' },
    contacto: 'Contacto',
    siguenos: 'Síguenos',
    hechoEn: 'Hecho a mano en México.',
    cotizar: 'Cotizar',
    precioCotizar: 'Precio: cotizar',
    video: 'Video',
    pedirWhatsapp: 'Pedir por WhatsApp',
    preguntarWa: 'Preguntar por WhatsApp',
    msgWhatsappFlotante: (nombre: string) => `Hola, vengo de la página web de ${nombre} y me gustaría información.`,
    msgPieza: (nombre: string, url: string) => `Hola, me interesa esta pieza: ${nombre}\n${url}`,
    abrirMenu: 'Abrir menú',
    escribenos: 'Escríbenos por WhatsApp',
  },
  en: {
    inicio: '/en/',
    links: [
      { href: '/en/', texto: 'Home' },
      { href: '/en/catalog/', texto: 'Catalog' },
      { href: '/en/#how-to-order', texto: 'How to order' },
      { href: '/en/#about', texto: 'About us' },
      { href: '/en/#contact', texto: 'Contact' },
    ],
    otroIdioma: { codigo: 'ES', etiqueta: 'Español' },
    contacto: 'Contact',
    siguenos: 'Follow us',
    hechoEn: 'Handmade in Mexico.',
    cotizar: 'Request a quote',
    precioCotizar: 'Price: request a quote',
    video: 'Video',
    pedirWhatsapp: 'Ask on WhatsApp',
    preguntarWa: 'Ask on WhatsApp',
    msgWhatsappFlotante: (nombre: string) => `Hello, I found ${nombre} on your website and would like some information.`,
    msgPieza: (nombre: string, url: string) => `Hello, I'm interested in this piece: ${nombre}\n${url}`,
    abrirMenu: 'Open menu',
    escribenos: 'Message us on WhatsApp',
  },
} as const;

export const TEXTOS_EN = en;

export function nombreCategoria(id: string, lang: Lang) {
  if (lang === 'en') return en.categorias.find((c) => c.id === id)?.nombre ?? id;
  return CATEGORIAS.find((c) => c.id === id)?.nombre ?? id;
}

export function rutaProducto(id: string, lang: Lang) {
  return lang === 'en' ? `/en/catalog/${id}/` : `/catalogo/${id}/`;
}

// Nombre y resumen del producto en el idioma pedido.
// Si no hay traducción al inglés, se usa el texto en español.
export function textosProducto(producto: CollectionEntry<'productos'>, lang: Lang) {
  const t = lang === 'en' ? productosEn.productos.find((p) => p.slug === producto.id) : undefined;
  return {
    nombre: t?.nombre || producto.data.nombre,
    resumen: t?.resumen || producto.data.resumen,
    detalle: t?.detalle, // en español se usa el cuerpo del .md
    traducido: lang === 'es' || Boolean(t),
  };
}