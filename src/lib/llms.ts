import { faqs, specialtyTopics } from "./content";
import type { SanityEbook } from "./sanity";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  INSTAGRAM_URL,
  SITE_NAME,
  SITE_URL,
  TIENDA,
} from "./site";

/**
 * Normaliza precios tipo "$24.900,00" o "$14.999,99" a "24.900" / "14.999,99".
 */
function formatArs(value?: string) {
  if (!value) return null;
  const raw = value.replace(/[^\d.,]/g, "").trim();
  if (!raw) return null;

  const hasCommaDecimal = /,\d{1,2}$/.test(raw);
  const normalized = hasCommaDecimal
    ? raw.replace(/\./g, "").replace(",", ".")
    : raw.replace(/,/g, "");

  const amount = Number(normalized);
  if (!Number.isFinite(amount)) return raw;

  return new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

function productLine(ebook: SanityEbook, position: number) {
  const price = formatArs(ebook.price);
  const oldPrice = formatArs(ebook.oldPrice);
  const priceText = price ? `ARS ${price}` : "precio en la tienda";
  const oldPriceText = oldPrice ? ` (antes ARS ${oldPrice})` : "";

  return `${position}. ${ebook.title} — ${priceText}${oldPriceText} — ${ebook.link}`;
}

export function buildLlms(ebooks: SanityEbook[] = []) {
  const productList =
    ebooks.length > 0
      ? ebooks.map((ebook, index) => productLine(ebook, index + 1)).join("\n")
      : `Catálogo actualizado en la tienda oficial: ${TIENDA}`;

  const faqList = faqs
    .map(([question, answer]) => `**${question}**\n${answer}`)
    .join("\n\n");

  const topicList = specialtyTopics.map((topic) => `- ${topic}`).join("\n");

  return `# ${SITE_NAME} — Lic. Mariela Barruti

> Nutrición online en toda Argentina. Educación alimentaria con enfoque holístico, humano e integrativo, más eBooks prácticos y mini apps interactivas para sostener hábitos saludables.

## Resumen

${SITE_NAME} es el espacio de la Lic. Mariela Barruti, Licenciada en Nutrición y nutricionista holística con más de 20 años de experiencia clínica. Ofrece eBooks digitales y mini apps interactivas sobre alimentación consciente, microbiota intestinal, perimenopausia y ansiedad por la comida. La atención es online y está disponible en toda Argentina.

## Datos clave

- Sitio oficial: ${SITE_URL}/
- Tienda: ${TIENDA}
- Profesional: Lic. Mariela Barruti
- Especialidad: nutrición holística e integrativa
- Experiencia: más de 20 años en consultorio
- Modalidad: online, en toda Argentina
- Idioma: español (Argentina)
- Contacto: WhatsApp ${CONTACT_PHONE}
- Email: ${CONTACT_EMAIL}
- Instagram: ${INSTAGRAM_URL}
- Material educativo: no reemplaza la consulta profesional individual

## Productos (eBooks + mini app interactiva)

${productList}

Todos los productos son digitales, se compran en la tienda oficial y el acceso es ilimitado. Los precios pueden variar; verificá el valor final en la tienda.

## Preguntas frecuentes

${faqList}

## Temas de especialidad

${topicList}

## Enlaces

- [Inicio](${SITE_URL}/)
- [Tienda oficial](${TIENDA})
- [Instagram](${INSTAGRAM_URL})
- [WhatsApp](https://wa.me/5493544507975)
- [Email](mailto:${CONTACT_EMAIL})
`;
}
