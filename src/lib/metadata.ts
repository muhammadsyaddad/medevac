import type { Metadata } from "next";
import { site } from "./site";

// `title` ditulis tanpa nama brand; brand ditambahkan di sini.
export function pageMetadata(title: string, description: string): Metadata {
  return { title: `${title} | ${site.name}`, description };
}
