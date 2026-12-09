import { ogSize, renderOgImage } from "@/lib/og/renderOgImage";

export const alt = "Contatti, Cosimo Patronella";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Contatti",
    category: "Consulenza gratuita",
    footer: "cosimopatronella.it/contatti",
  });
}
