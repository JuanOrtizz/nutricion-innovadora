import { createClient } from "@sanity/client";
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";

export const SANITY_PROJECT_ID = import.meta.env["VITE_SANITY_PROJECT_ID"];
export const SANITY_DATASET = import.meta.env["VITE_SANITY_DATASET"];

export const sanityClient = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: "2025-01-01",
  useCdn: true,
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export const EBOOKS_QUERY = `*[_type == "ebook"] | order(featured desc, order asc) {
  _id,
  title,
  subtitle,
  description,
  cover,
  badge,
  price,
  oldPrice,
  cta,
  link,
  featured,
  "coverWidth": cover.asset->metadata.dimensions.width,
  "coverHeight": cover.asset->metadata.dimensions.height
}`;

export interface SanityEbook {
  _id: string;
  title: string;
  subtitle?: string;
  description?: string;
  cover?: SanityImageSource;
  coverWidth?: number;
  coverHeight?: number;
  badge?: string;
  price?: string;
  oldPrice?: string;
  cta?: string;
  link: string;
  featured?: boolean;
  order?: number;
}

export async function fetchEbooks(): Promise<SanityEbook[]> {
  return sanityClient.fetch<SanityEbook[]>(EBOOKS_QUERY);
}
