import { defineField, defineType } from "sanity";

export const ebookType = defineType({
  name: "ebook",
  title: "eBooks y Colecciones",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtítulo",
      type: "string",
      description: "Ej: eBook + Mini App Interactiva",
    }),
    defineField({
      name: "description",
      title: "Descripción breve",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "cover",
      title: "Portada",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "badge",
      title: "Etiqueta (Badge)",
      type: "string",
      description: "Ej: MÁS ELEGIDO · 50% OFF o 40% OFF",
    }),
    defineField({
      name: "price",
      title: "Precio actual",
      type: "string",
      description: "Ej: $24.900,00",
    }),
    defineField({
      name: "oldPrice",
      title: "Precio anterior (tachado)",
      type: "string",
      description: "Ej: $49.900,00",
    }),
    defineField({
      name: "cta",
      title: "Texto del botón",
      type: "string",
      initialValue: "Comprar eBook",
    }),
    defineField({
      name: "link",
      title: "Link de compra (Tienda)",
      type: "url",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Destacado (aparece primero y grande)",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Orden",
      type: "number",
      initialValue: 10,
    }),
  ],
  orderings: [
    {
      title: "Destacado primero y orden",
      name: "featuredAndOrder",
      by: [
        { field: "featured", direction: "desc" },
        { field: "order", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "price",
      media: "cover",
    },
  },
});
