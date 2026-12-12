export const CATEGORIAS = [
  "Derecho Civil",
  "Derecho Procesal",
  "Derecho Notarial",
  "Derecho Registral",
  "Derecho Constitucional",
  "Derecho Penal",
  "Derecho Internacional",
  "Jurisprudencia",
  "Legislación",
] as const;

export type Categoria = (typeof CATEGORIAS)[number];

export function slugCategoria(category: Categoria): string {
  return category
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function rutaCategoria(category: Categoria): string {
  return `/categorias/${slugCategoria(category)}/`;
}
