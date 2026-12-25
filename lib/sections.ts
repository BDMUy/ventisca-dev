// Orden de la landing: lo que hago, pruebas, quién soy, cómo trabajo y contacto.
// La landing, el menú y el pie leen esta lista, así el orden y los números
// ("02 · Servicios") coinciden siempre. El hero es la sección 01.
export const sectionOrder = ["servicios", "proyectos", "sobre-mi", "proceso", "demos", "preguntas", "contacto"] as const;
export type SectionId = (typeof sectionOrder)[number];

export const sectionNumber = (id: SectionId) => String(sectionOrder.indexOf(id) + 2).padStart(2, "0");

// Las que van en el menú y en el pie: todas menos Contacto, que tiene su botón.
export const menuSections = sectionOrder.filter((id) => id !== "contacto");
