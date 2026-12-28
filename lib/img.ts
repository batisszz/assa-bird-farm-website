// Varian WebP dihasilkan dengan suffix lebar: /images/hero-960.webp
export const webpVariant = (src: string, width: number) => src.replace(/\.webp$/, `-${width}.webp`);

export const webpSet = (src: string, widths: number[], original?: number) =>
  [
    ...widths.map((w) => `${webpVariant(src, w)} ${w}w`),
    ...(original ? [`${src} ${original}w`] : []),
  ].join(", ");
