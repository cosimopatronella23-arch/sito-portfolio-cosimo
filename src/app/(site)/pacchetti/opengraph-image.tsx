import { ogSize, renderOgImage } from "@/lib/og/renderOgImage";

export const alt = "Pacchetti, Cosimo Patronella";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Pacchetti",
    category: "Siti su misura",
    footer: "cosimopatronella.it/pacchetti",
  });
}
