// Los textos y productos de cada diseño están en disenos.json
// (se editan desde el panel: Configuración → Diseños).
import datos from './disenos.json';

export interface InfoDiseno {
  slug: string; // URL: /disenos/calendario-azteca/
  nombre: string; // nombre corto para botones
  titulo: string;
  descripcion: string; // para Google (máx. ~155 caracteres)
  intro: string[];
  preguntas: { p: string; r: string }[];
  whatsapp: string;
  productos: string[]; // slugs de los productos que salen en la página
}

export const DISENOS = datos.disenos as InfoDiseno[];