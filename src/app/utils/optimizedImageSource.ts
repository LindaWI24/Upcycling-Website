export function optimizedImageSource(src: string): string {
  const galleryImage = /^\/images\/galerie\/([^/]+\.webp)$/i.exec(src);
  if (galleryImage) {
    return `/images/galerie/optimized/${galleryImage[1]}`;
  }

  const jpegImage = /^\/images\/(.+)\.(?:jpe?g)$/i.exec(src);
  if (jpegImage) {
    return `/images/optimized/${jpegImage[1]}.webp`;
  }

  return src;
}
