import { ogSize, renderOgImage } from "@/lib/og/renderOgImage";

export const alt = "Chi sono, Cosimo Patronella";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Chi sono",
    category: "Web & Graphic Designer",
    footer: "cosimopatronella.it/chi-sono",
  });
}
