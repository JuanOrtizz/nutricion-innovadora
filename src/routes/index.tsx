import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  Gift,
  Instagram,
  Menu,
  ShieldCheck,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";

import { Button } from "@/components/ui/button";
import { fetchEbooks, urlFor, type SanityEbook } from "@/lib/sanity";

const WHATSAPP = `https://wa.me/5493544507975?text=${encodeURIComponent(
  "¡Hola! Quiero recibir asesoramiento personalizado sobre los eBooks de Nutrición Innovadora. ¡Gracias!",
)}`;
const TIENDA = "https://tienda.nutricioninnovadora.com.ar/";

const navLinks = [
  { href: "#quien-soy", label: "Quién soy" },
  { href: "#catalogo", label: "Productos" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#preguntas", label: "Preguntas frecuentes" },
];

const SITE_URL = "https://nutricioninnovadora.com.ar";
const SITE_NAME = "Nutrición Innovadora";
const CONTACT_PHONE = "+5493544507975";
const INSTAGRAM_URL = "https://www.instagram.com/marielabarruti.nutricionista";

export const Route = createFileRoute("/")({
  loader: async (): Promise<CatalogItem[]> => {
    try {
      const ebooks = await fetchEbooks();
      const mapped = ebooks.map(mapEbook);
      return mapped.length > 0 ? mapped : fallbackCatalog;
    } catch {
      return fallbackCatalog;
    }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title:
          "Nutrición Online en Argentina | eBooks de la Lic. Mariela Barruti",
      },
      {
        name: "description",
        content:
          "Nutrición online en Argentina con la Lic. Mariela Barruti. eBooks de alimentación consciente, microbiota y perimenopausia, con mini apps interactivas.",
      },
      {
        name: "keywords",
        content:
          "nutrición online, nutricionista holística, nutrición en Argentina, ebooks de nutrición, alimentación consciente, microbiota, perimenopausia, ansiedad por la comida, Mariela Barruti",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "author", content: "Lic. Mariela Barruti" },
      { name: "geo.region", content: "AR" },
      { name: "geo.placename", content: "Argentina" },
      { property: "og:locale", content: "es_AR" },
      { property: "og:site_name", content: SITE_NAME },
      {
        property: "og:title",
        content: "Nutrición Online en Argentina | Lic. Mariela Barruti",
      },
      {
        property: "og:description",
        content:
          "eBooks de nutrición y bienestar creados desde más de 20 años de experiencia. Alimentación consciente, microbiota y perimenopausia, con mini apps interactivas.",
      },
      { property: "og:image", content: `${SITE_URL}/hero.webp` },
      { property: "og:image:width", content: "2752" },
      { property: "og:image:height", content: "1536" },
      {
        property: "og:image:alt",
        content: "Lic. Mariela Barruti - Nutrición Innovadora",
      },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Nutrición Online en Argentina | Lic. Mariela Barruti",
      },
      {
        name: "twitter:description",
        content:
          "eBooks de nutrición y bienestar creados desde más de 20 años de experiencia. Mini apps interactivas incluidas.",
      },
      { name: "twitter:image", content: `${SITE_URL}/hero.webp` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildStructuredData(loaderData ?? fallbackCatalog),
        ),
      },
    ],
  }),
  component: Index,
});

interface CatalogItem {
  id: number;
  featured: boolean;
  title: string;
  subtitle: string;
  text: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  badge: string;
  oldPrice: string;
  price: string;
  cta: string;
  link: string;
}

const fallbackCatalog: CatalogItem[] = [
  {
    id: 1,
    featured: true,
    title: "Colección Bienestar — 4 Ebooks + Mini App Interactiva",
    subtitle: "Pack Completo · 4 eBooks + Mini App Interactiva",
    text: "El programa integral definitivo: incluye los 4 eBooks esenciales de nutrición consciente, planes alimentarios y acceso a su mini app interactiva de acompañamiento.",
    cover: "/coleccion-de-bienestar.webp",
    coverWidth: 352,
    coverHeight: 352,
    badge: "MÁS ELEGIDO · 50% OFF",
    oldPrice: "$49.900,00",
    price: "$24.900,00",
    cta: "Comprar Colección Completa",
    link: "https://tienda.nutricioninnovadora.com.ar/products/coleccion-de-bienestar",
  },
  {
    id: 2,
    featured: false,
    title: "Alimentación en la perimenopausia — Ebook",
    subtitle: "eBook + Mini App Interactiva",
    text: "Estrategias nutricionales y hábitos prácticos para transitar esta etapa con equilibrio hormonal, vitalidad y liviandad, sin dietas restrictivas.",
    cover: "/alimentacion-perimenopausia.webp",
    coverWidth: 352,
    coverHeight: 528,
    badge: "40% OFF",
    oldPrice: "$25.000,00",
    price: "$15.000,00",
    cta: "Comprar eBook",
    link: "https://tienda.nutricioninnovadora.com.ar/products/alimentacion-en-la-perimenopausia-ebook",
  },
  {
    id: 3,
    featured: false,
    title: "Alimentación para favorecer el equilibrio metabólico",
    subtitle: "eBook + Mini App Interactiva",
    text: "Una guía clara y aplicable para activar tu metabolismo, regular tus niveles de energía y desinflamar tu cuerpo desde la ciencia y la empatía.",
    cover: "/equilibrio-metabolico.webp",
    coverWidth: 352,
    coverHeight: 528,
    badge: "40% OFF",
    oldPrice: "$25.000,00",
    price: "$15.000,00",
    cta: "Comprar eBook",
    link: "https://tienda.nutricioninnovadora.com.ar/products/alimentacion-para-favorecer-el-equilibrio-metabolico",
  },
  {
    id: 4,
    featured: false,
    title: "Estrategias para controlar la ansiedad con la comida — Ebook",
    subtitle: "eBook + Mini App Interactiva",
    text: "Herramientas de nutrición consciente y gestión emocional para liberarte del hambre emocional, los picoteos constantes y la culpa al comer.",
    cover: "/ansiedad-comida.webp",
    coverWidth: 352,
    coverHeight: 528,
    badge: "40% OFF",
    oldPrice: "$25.000,00",
    price: "$15.000,00",
    cta: "Comprar eBook",
    link: "https://tienda.nutricioninnovadora.com.ar/products/estrategias-para-controlar-la-ansiedad-con-la-comida-ebook",
  },
];

function mapEbook(item: SanityEbook, index: number): CatalogItem {
  return {
    id: index + 1,
    featured: Boolean(item.featured),
    title: item.title,
    subtitle: item.subtitle ?? "",
    text: item.description ?? "",
    cover: item.cover
      ? urlFor(item.cover).width(800).auto("format").url()
      : "/hero.webp",
    coverWidth: item.coverWidth ?? 800,
    coverHeight: item.coverHeight ?? 800,
    badge: item.badge ?? "",
    oldPrice: item.oldPrice ?? "",
    price: item.price ?? "",
    cta: item.cta ?? "Comprar eBook",
    link: item.link,
  };
}

function Catalog({ products }: { products: CatalogItem[] }) {
  if (products.length === 0) {
    return null;
  }

  const featuredProduct = products.find((p) => p.featured) || products[0]!;
  const otherProducts = products.filter((p) => p.id !== featuredProduct.id);

  return (
    <section
      id="catalogo"
      className="mx-auto max-w-7xl px-5 pb-20 pt-10 lg:px-10 lg:pb-28 lg:pt-14"
    >
      <SectionTitle kicker="Catálogo oficial" center>
        Elegí cómo transformar tu bienestar
      </SectionTitle>
      <p className="mx-auto mt-6 max-w-2xl text-center leading-7 text-muted-foreground">
        Material práctico creado desde más de dos décadas de experiencia
        clínica. Todos nuestros productos incluyen acceso exclusivo a su propia
        mini app interactiva de regalo.
      </p>

      {/* Producto Destacado Principal (Colección de Bienestar) */}
      <div className="mx-auto mt-12 max-w-5xl lg:mt-16">
        <article className="relative overflow-hidden rounded-2xl border-2 border-primary/60 bg-gradient-to-br from-card via-card to-deep/80 p-6 shadow-[var(--shadow-gold)] transition-all duration-300 hover:border-primary lg:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-sm overflow-hidden rounded-xl border border-primary/30 bg-deep sm:aspect-[16/10] lg:aspect-square">
              {featuredProduct.cover ? (
                <img
                  src={featuredProduct.cover}
                  width={featuredProduct.coverWidth}
                  height={featuredProduct.coverHeight}
                  loading="lazy"
                  alt={featuredProduct.title}
                  className="size-full object-contain bg-background/20"
                />
              ) : (
                <div className="grid size-full place-items-center">
                  <BookOpen className="size-14 text-primary" />
                </div>
              )}
              <span className="absolute left-3 top-3 rounded-md bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-primary-foreground shadow-md">
                {featuredProduct.badge}
              </span>
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Recomendado · Acceso Completo
              </span>
              <h3 className="mt-2 text-2xl font-semibold leading-tight text-cream sm:text-3xl lg:text-4xl">
                {featuredProduct.title}
              </h3>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/60">
                {featuredProduct.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {featuredProduct.text}
              </p>

              <div className="mt-4 inline-flex items-center gap-2.5 rounded-lg border border-primary/30 bg-primary/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-primary">
                <Gift className="size-4 shrink-0 text-primary" />
                <span>
                  Bonus Track: Mini App Interactiva incluida de regalo
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-3.5">
                <s className="text-base text-muted-foreground">
                  {featuredProduct.oldPrice}
                </s>
                <span className="font-display text-3xl font-bold text-cream sm:text-4xl">
                  {featuredProduct.price}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Pago único · Acceso ilimitado
                </span>
              </div>

              <div className="mt-6">
                <Button
                  asChild
                  size="lg"
                  className="w-full text-xs font-extrabold tracking-[0.12em] shadow-lg sm:w-auto"
                >
                  <a
                    href={featuredProduct.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {featuredProduct.cta}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Otros 3 Productos en Grid */}
      <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
        {otherProducts.map((p) => (
          <article
            key={p.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--shadow-gold)]"
          >
            <div className="relative h-52 w-full overflow-hidden border-b border-border bg-deep/50 p-2 sm:h-56">
              {p.cover ? (
                <img
                  src={p.cover}
                  width={p.coverWidth}
                  height={p.coverHeight}
                  loading="lazy"
                  alt={p.title}
                  className="size-full rounded object-contain transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="grid size-full place-items-center">
                  <BookOpen className="size-10 text-primary" />
                </div>
              )}
              <span className="absolute left-3 top-3 rounded bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground shadow">
                {p.badge}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-foreground/50">
                {p.subtitle}
              </span>
              <h3 className="mt-1.5 text-lg font-semibold leading-snug text-cream">
                {p.title}
              </h3>
              <p className="mt-2.5 flex-1 text-xs leading-5 text-muted-foreground">
                {p.text}
              </p>

              <div className="mt-3.5 flex items-center gap-1.5 rounded-md bg-primary/10 px-2.5 py-1.5 text-[11px] font-semibold text-primary">
                <Gift className="size-3.5 shrink-0" />
                <span>Bonus Track: Mini App Interactiva</span>
              </div>

              <div className="mt-4 flex items-baseline gap-2.5">
                <s className="text-xs text-muted-foreground">{p.oldPrice}</s>
                <span className="font-display text-2xl font-bold text-cream">
                  {p.price}
                </span>
              </div>

              <Button
                asChild
                className="mt-5 w-full text-[11px] font-bold tracking-[0.12em]"
              >
                <a href={p.link} target="_blank" rel="noreferrer">
                  {p.cta}
                </a>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const testimonials = [
  {
    initials: "LC",
    name: "Lorena C.",
    city: "Córdoba Capital",
    rating: 5,
    quote:
      "La verdad q me re sirvio! Tenia mucha hinchazon y en 3 semanas ya me sentia mucho mejor. No es una dieta mas, te explica el porq de todo. Lo recomiendo!!",
  },
  {
    initials: "MS",
    name: "Mariela S.",
    city: "Villa Dolores, Córdoba",
    rating: 5,
    quote:
      "Tenía miedo de no poder seguirla pero es re facil de leer y llevar. La hago desde el celular mientras viajo. Me cambio la forma de comer, gracias Mari!!",
  },
  {
    initials: "VS",
    name: "Vanesa S.",
    city: "Mina Clavero, Córdoba",
    rating: 4,
    quote:
      "Muy bueno el material y bien claro. Me hubiera gustado algun menu mas armado para las q no tenemos tanto tiempo, pero igual lo recomiendo. La app esta buenisima.",
  },
  {
    initials: "AG",
    name: "Analia G.",
    city: "Villa Carlos Paz, Córdoba",
    rating: 4,
    quote:
      "Me ayudo un monton con la ansiedad por comer. Baje un par de kilos pero lo mejor es q ya no me siento culpable dspues de comer. Le pondria 5 pero algunas recetas no me salieron jaja",
  },
  {
    initials: "PB",
    name: "Paula B.",
    city: "Buenos Aires",
    rating: 5,
    quote:
      "Lo compre medio desconfiada y la verdad me sorprendio. Se nota la experiencia de Mariela y el acceso es inmediato. Muy conforme con todo.",
  },
  {
    initials: "NR",
    name: "Natalia R.",
    city: "Mendoza",
    rating: 5,
    quote:
      "Muy completo y bien explicado. Me costo un poco el tema de la microbiota pero con el material lo fui entendiendo. La atencion por whatsapp tambien es muy buena.",
  },
];

const faqs: [string, string][] = [
  [
    "¿Cuánto tiempo necesito por día?",
    "Podés avanzar a tu ritmo. Con 15 a 20 minutos por día ya podés incorporar conceptos y empezar a aplicarlos.",
  ],
  [
    "¿Lo puedo ver desde el celular?",
    "Sí. Todo el contenido funciona en celular, tablet y computadora. La mini app está optimizada para Android y navegadores modernos.",
  ],
  [
    "¿Voy a tener soporte?",
    "Sí. Ante cualquier dificultad con el acceso o los materiales, vas a poder escribirnos para recibir ayuda.",
  ],
  [
    "¿Por cuánto tiempo tengo acceso?",
    "El acceso es de por vida. Podés volver al contenido siempre que lo necesites y avanzar sin apuro.",
  ],
  [
    "¿Qué formas de pago aceptan?",
    "Escribinos por WhatsApp y te contamos las opciones disponibles al momento de tu compra.",
  ],
];

function parseArsPrice(price: string) {
  return Number(price.replace(/[^\d,]/g, "").replace(",", "."));
}

function absoluteUrl(value: string) {
  return value.startsWith("http") ? value : `${SITE_URL}${value}`;
}

function buildStructuredData(products: CatalogItem[]) {
  const organizationId = `${SITE_URL}/#organization`;
  const personId = `${SITE_URL}/#mariela`;
  const websiteId = `${SITE_URL}/#website`;
  const webpageId = `${SITE_URL}/#webpage`;

  const organization = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": organizationId,
    name: SITE_NAME,
    alternateName: "Lic. Mariela Barruti - Nutrición Holística",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.webp`,
    image: `${SITE_URL}/hero.webp`,
    description:
      "Nutrición online en toda Argentina. eBooks y mini apps interactivas de alimentación consciente, microbiota, perimenopausia y ansiedad por la comida, creados por la Lic. Mariela Barruti.",
    founder: { "@id": personId },
    areaServed: { "@type": "Country", name: "Argentina" },
    availableLanguage: "es-AR",
    priceRange: "$$",
    sameAs: [INSTAGRAM_URL, "https://tienda.nutricioninnovadora.com.ar/"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT_PHONE,
        contactType: "customer service",
        areaServed: "AR",
        availableLanguage: ["Spanish"],
      },
    ],
  };

  const person = {
    "@type": "Person",
    "@id": personId,
    name: "Mariela Barruti",
    honorificPrefix: "Lic.",
    jobTitle: "Licenciada en Nutrición y nutricionista holística",
    description:
      "Licenciada en Nutrición con más de 20 años de experiencia. Creadora de Nutrición Innovadora, un espacio de educación alimentaria con enfoque holístico, humano e integrativo.",
    image: `${SITE_URL}/mariela.webp`,
    url: `${SITE_URL}/#quien-soy`,
    sameAs: [INSTAGRAM_URL],
    worksFor: { "@id": organizationId },
    knowsAbout: [
      "Nutrición",
      "Nutrición holística",
      "Alimentación consciente",
      "Microbiota intestinal",
      "Perimenopausia",
      "Ansiedad por la comida",
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: "es-AR",
    publisher: { "@id": organizationId },
  };

  const webPage = {
    "@type": "WebPage",
    "@id": webpageId,
    url: `${SITE_URL}/`,
    name: "Nutrición Online en Argentina | Lic. Mariela Barruti",
    description:
      "eBooks de nutrición y bienestar con mini apps interactivas, creados por la Lic. Mariela Barruti desde más de 20 años de experiencia.",
    isPartOf: { "@id": websiteId },
    about: [{ "@id": personId }, { "@id": organizationId }],
    inLanguage: "es-AR",
    primaryImageOfPage: `${SITE_URL}/hero.webp`,
  };

  const service = {
    "@type": "Service",
    name: "Consultas y educación nutricional online",
    serviceType: "Nutrición online",
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: "Argentina" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}/`,
    },
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  const productList = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#productos`,
    name: "eBooks de Nutrición Innovadora",
    itemListElement: products.map((product, index) => {
      const price = parseArsPrice(product.price);

      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.title,
          description: product.text,
          image: absoluteUrl(product.cover),
          brand: { "@type": "Brand", name: SITE_NAME },
          offers: {
            "@type": "Offer",
            ...(Number.isFinite(price) ? { price } : {}),
            priceCurrency: "ARS",
            availability: "https://schema.org/InStock",
            url: product.link,
            seller: { "@id": organizationId },
          },
        },
      };
    }),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      person,
      website,
      webPage,
      service,
      faqPage,
      productList,
    ],
  };
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="group py-2">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full cursor-pointer list-none items-center justify-between gap-5 py-5 text-left font-medium text-cream"
      >
        <span>{question}</span>
        <ChevronDown
          className={`size-5 shrink-0 text-primary transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-muted-foreground">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({
  kicker,
  children,
  center = false,
}: {
  kicker: string;
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
        {kicker}
      </p>
      <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight text-cream sm:text-4xl lg:text-5xl">
        {children}
      </h2>
    </div>
  );
}

function Index() {
  const products = Route.useLoaderData();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setShowScrollTop(currentScrollY > 500);

      // Al inicio de la página siempre visible
      if (currentScrollY < 60) {
        setShowHeader(true);
      } else if (currentScrollY > lastScrollY.current + 5) {
        // Scrolleando hacia abajo -> baja/se esconde
        setShowHeader(false);
      } else if (currentScrollY < lastScrollY.current - 5) {
        // Scrolleando hacia arriba -> aparece
        setShowHeader(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navegación a secciones: un único scroll suave, compensando la altura del header fijo.
  // (Antes se reprogramaban correcciones a los 900ms/1600ms que peleaban con el scroll del usuario.)
  const goToSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    const headerBar = document.querySelector<HTMLElement>("header > div");
    const headerOffset = (headerBar?.offsetHeight ?? 80) + 16;
    const top =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    window.history.replaceState(null, "", href);
  };

  const goToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b border-foreground/10 bg-deep/85 backdrop-blur-md transition-transform duration-300 ease-in-out ${
          showHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1400px] items-center justify-between gap-3 px-4 lg:h-24 lg:px-6">
          <a href="#" onClick={goToTop} className="flex items-center gap-2">
            <img
              src="/logo.webp"
              alt="Lic. Mariela Barruti - Nutrición Holística"
              width={1902}
              height={902}
              className="h-14 w-auto max-w-[240px] object-contain sm:h-[4.5rem] sm:max-w-[340px] lg:h-20 lg:max-w-[420px]"
            />
          </a>
          <nav
            aria-label="Navegación principal"
            className="flex items-center gap-2 sm:gap-5"
          >
            <Button
              asChild
              className="min-h-10 px-4 hover:translate-y-0 active:translate-y-0 sm:px-6 lg:min-h-9 lg:px-4 lg:text-[11px]"
            >
              <a href={TIENDA} target="_blank" rel="noreferrer">
                Tienda
              </a>
            </Button>
            <ul className="hidden items-center gap-6 xl:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => goToSection(event, link.href)}
                    className="nav-link text-[11px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              size="icon"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="nav-movil"
              className="grid size-11 min-h-11 shrink-0 place-items-center border border-primary/50 text-primary hover:translate-y-0 hover:bg-primary hover:text-primary-foreground active:translate-y-0 xl:hidden"
            >
              {menuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
              <span className="sr-only">Abrir o cerrar el menú</span>
            </Button>
          </nav>
        </div>
        <div
          id="nav-movil"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`grid overflow-hidden bg-deep/95 backdrop-blur-md transition-all duration-300 ease-out xl:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="mx-auto max-w-7xl border-t border-border px-5 py-3 lg:px-10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => goToSection(event, link.href)}
                    className="nav-link inline-block py-4 text-xs font-bold uppercase tracking-[0.18em] text-cream transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <section className="relative flex min-h-[88svh] items-center overflow-hidden border-b border-border sm:min-h-[92svh]">
        <img
          src="/hero.webp"
          alt="Lic. Mariela Barruti - Nutrición Innovadora"
          width={2752}
          height={1536}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-[32%_center] sm:object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,24,18,0.48)_0%,rgba(18,24,18,0.68)_35%,rgba(18,24,18,0.9)_70%,rgba(18,24,18,0.97)_100%)] lg:bg-[linear-gradient(90deg,rgba(18,24,18,0.92)_0%,rgba(18,24,18,0.85)_45%,rgba(18,24,18,0.45)_80%),linear-gradient(0deg,rgba(18,24,18,0.95)_0%,transparent_50%)]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl px-5 pb-12 pt-28 sm:pb-16 sm:pt-32 lg:px-10 lg:pb-20">
          <div className="max-w-4xl">
            <p className="mb-4 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary sm:mb-5 sm:gap-3 sm:text-xs">
              <span className="h-px w-6 bg-primary sm:w-10" /> Nutrición
              Innovadora · eBooks digitales
            </p>
            <h1 className="max-w-4xl text-[clamp(2.15rem,7.5vw,6rem)] font-medium leading-[0.95] text-cream sm:leading-[0.88]">
              eBooks de nutrición{" "}
              <em className="font-normal text-primary">para cuidarte</em> con
              conocimiento
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-foreground/85 sm:mt-7 sm:text-base sm:leading-7 lg:text-lg">
              Creados por la Lic. Mariela Barruti desde más de 20 años de
              experiencia en nutrición, con una mirada integrativa, humana y
              cercana. Encontrá guías prácticas para comprender tu cuerpo y
              acompañar tu bienestar, sin dietas imposibles ni culpas.
            </p>
            <p className="mt-3 max-w-2xl text-xs leading-5 text-foreground/80 sm:mt-4 sm:text-sm sm:leading-6">
              Algunos eBooks también incluyen mini apps interactivas para
              motivarte y ayudarte a llevar lo que aprendés a tus hábitos de
              cada día.
            </p>
            <Button asChild size="lg" className="mt-6 w-full sm:mt-8 sm:w-auto">
              <a href={TIENDA} target="_blank" rel="noreferrer">
                Ir a la tienda
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* 1. QUIÉN SOY & FILOSOFÍA (Unificado, humano y empático) */}
      <section
        id="quien-soy"
        className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 lg:px-10 lg:pb-14 lg:pt-28"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
          <div className="relative mx-auto max-w-[15rem] sm:max-w-[17rem] lg:max-w-[20rem]">
            <div className="absolute -bottom-3 -right-3 size-3/4 rounded-2xl border-2 border-primary/40" />
            <img
              src="/mariela.webp"
              loading="lazy"
              alt="Licenciada Mariela Barruti"
              width={690}
              height={908}
              className="relative aspect-[3/4] w-full rounded-xl object-cover object-top shadow-2xl"
            />
          </div>

          <div>
            <SectionTitle kicker="Soy Mariela Barruti">
              Volvé a confiar en las señales de tu cuerpo.
            </SectionTitle>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Soy Licenciada en Nutrición y nutricionista holística. Durante
                más de 20 años de consultorio confirmé una verdad fundamental:{" "}
                <span className="font-semibold text-cream">
                  tu cuerpo no está fallando, está intentando hablarte.
                </span>
              </p>
              <p>
                Si solés sentir hinchazón, cansancio, pesadez o culpa al comer
                tras probar dietas restrictivas, no necesitás más prohibiciones.
                Necesitás comprensión y herramientas prácticas que se adapten a
                tu vida real.
              </p>
              <p>
                Creé{" "}
                <span className="font-semibold text-primary">
                  Nutrición Innovadora
                </span>{" "}
                para acercarte guías claras, cercanas y científicamente
                respaldadas, acompañadas por mini apps interactivas que
                transforman la teoría en hábitos sostenibles.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-card px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary hover:text-cream"
              >
                <Instagram className="size-4" /> @marielabarruti.nutricionista
              </a>
              <span className="text-xs text-muted-foreground">
                Más de 3.500 mujeres acompañadas
              </span>
            </div>
          </div>
        </div>

        {/* Métricas clave en tarjetas limpias */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-16">
          {[
            ["+20 años", "Experiencia en consultorio clínico"],
            ["+3.500", "Mujeres guiadas hacia su bienestar"],
            ["100%", "Enfoque holístico e integrativo"],
          ].map(([num, label]) => (
            <div
              key={label}
              className="rounded-xl border border-primary/20 bg-deep/50 p-6 text-center backdrop-blur transition-colors hover:border-primary/40"
            >
              <strong className="font-display text-4xl font-semibold text-primary sm:text-5xl">
                {num}
              </strong>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-foreground/75">
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* El cambio de perspectiva: de la culpa a la liviandad */}
        <div className="mt-12 rounded-2xl border border-border bg-card p-8 sm:p-12 lg:mt-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Una nueva forma de cuidarte
            </span>
            <h3 className="mt-3 text-2xl font-medium text-cream sm:text-3xl">
              Cuando comprendés lo que pasa adentro, todo cambia afuera.
            </h3>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 md:divide-x md:divide-border">
            <div className="space-y-4 md:pr-8">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-destructive/80">
                Lo que dejamos atrás:
              </span>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {[
                  "Confusión frente a dietas contradictorias",
                  "Hinchazón, fatiga y digestión pesada",
                  "Culpa al comer y reglas imposibles",
                  "Resultados que duran solo unos días",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <X className="size-4 shrink-0 text-destructive/70" /> {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 md:pl-8">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                Lo que vas a conquistar:
              </span>
              <ul className="space-y-3 text-sm text-cream/90">
                {[
                  "Claridad y autonomía para elegir con paz",
                  "Digestión liviana y energía estable",
                  "Conexión genuina con tus señales de saciedad",
                  "Hábitos flexibles que disfrutás sostener",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <Check className="size-4 shrink-0 text-primary" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATÁLOGO DE PRODUCTOS (Destacado #1 + 3 eBooks con garantía integrada) */}
      <Catalog products={products} />

      {/* Franja de tranquilidad / garantía antes de opiniones */}
      <section className="border-y border-border bg-deep/70 py-14 lg:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 text-center sm:flex-row sm:text-left">
          <div className="grid size-20 shrink-0 place-items-center rounded-full border border-primary bg-primary/10 text-primary">
            <ShieldCheck className="size-10" />
          </div>
          <div>
            <h3 className="text-2xl font-medium text-cream">
              Tu tranquilidad está 100% asegurada
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Tenés 7 días de garantía incondicional. Además, contás con acceso
              ilimitado de por vida al material y a las mini apps interactivas
              desde tu celular, tablet o computadora.
            </p>
          </div>
        </div>
      </section>

      {/* 3. TESTIMONIOS Y COMUNIDAD */}
      <section
        id="opiniones"
        className="bg-gradient-to-b from-cream via-[#fbf7f0] to-cream py-20 text-deep lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Testimonios de nuestra comunidad
            </span>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Historias de mujeres que aprendieron a escucharse
            </h2>
            <p className="mt-4 text-base leading-relaxed text-deep/75 sm:text-lg">
              El verdadero cambio no empieza con una restricción, sino cuando
              recuperás la paz con tu cuerpo.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {testimonials.map(({ initials, name, city, quote, rating }) => (
              <figure
                key={name}
                className="flex flex-col justify-between rounded-2xl border border-deep/10 bg-white/70 p-7 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="flex gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        aria-hidden="true"
                        className={
                          i < rating
                            ? "size-4 fill-current"
                            : "size-4 text-deep/25"
                        }
                      />
                    ))}
                    <span className="sr-only">{rating} de 5 estrellas</span>
                  </div>
                  <blockquote className="mt-4 font-display text-lg italic leading-relaxed text-deep/90">
                    “{quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3.5 border-t border-deep/10 pt-4">
                  <span className="grid size-10 place-items-center rounded-full bg-deep text-xs font-bold text-cream shadow-inner">
                    {initials}
                  </span>
                  <div>
                    <strong className="block text-sm font-semibold text-deep">
                      {name}
                    </strong>
                    <small className="text-xs text-deep/60">{city}</small>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PREGUNTAS FRECUENTES */}
      <section id="preguntas" className="mx-auto max-w-4xl px-5 py-20 lg:py-28">
        <SectionTitle kicker="Preguntas frecuentes" center>
          Todo lo que necesitás saber
        </SectionTitle>
        <div className="mt-12 divide-y divide-border border-y border-border lg:mt-16">
          {faqs.map(([question, answer]) => (
            <FaqItem key={question} question={question} answer={answer} />
          ))}
        </div>
      </section>

      <footer className="border-t border-border bg-deep px-5 py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-12">
            <div>
              <p className="max-w-sm text-sm leading-7 text-muted-foreground">
                Nutrición Innovadora es el espacio de la Lic. Mariela Barruti
                para acercarte guías prácticas y mini apps interactivas que te
                ayudan a comprender tu cuerpo y cuidarte con conocimiento.
              </p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-card px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary hover:text-cream"
              >
                <WhatsAppIcon className="size-4" /> Quiero asesoramiento
                personalizado
              </a>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-cream">
                Explorar
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => goToSection(event, link.href)}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-cream">
                Contacto
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href={TIENDA}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ShoppingBag className="size-4" /> Tienda online
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Instagram className="size-4" /> Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <WhatsAppIcon className="size-4" /> WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-center text-xs leading-6 text-muted-foreground md:flex-row md:text-left">
            <p>© 2026 Lic. Mariela Barruti · Todos los derechos reservados.</p>
            <p className="max-w-md">
              Este material es educativo y no reemplaza la consulta profesional
              individual.
            </p>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3 md:bottom-7 md:right-7">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Volver arriba"
          className={`grid size-12 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-gold)] ring-2 ring-primary/40 ring-offset-2 ring-offset-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 ${
            showScrollTop
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <ArrowUp className="size-5" />
        </button>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          aria-label="Escribinos y empezá tu cambio"
          className="grid size-14 cursor-pointer place-items-center rounded-full bg-success text-white shadow-xl transition-transform duration-300 hover:scale-105"
        >
          <WhatsAppIcon className="size-7 text-white" />
        </a>
      </div>
    </main>
  );
}
