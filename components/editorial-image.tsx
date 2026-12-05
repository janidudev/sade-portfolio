/* A statically resized WebP avoids an internal request through the private preview gate. */
/* eslint-disable @next/next/no-img-element */
export function EditorialImage({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  const path = '/images/gallery/' + name;
  return (
    <img src={path + '-440.webp'} srcSet={`${path}-440.webp 440w, ${path}-720.webp 720w`}
      sizes={sizes} alt={alt} loading="lazy" decoding="async" />
  );
}
