// Keep the original photo and quality; let phones request fewer pixels.
export function responsiveImageSources(source: string): string | undefined {
  if (!source.startsWith("https://images.unsplash.com/")) return undefined;
  return [640, 960, 1280, 1920, 2560]
    .map((width) => {
      const url = new URL(source);
      url.searchParams.set("w", String(width));
      url.searchParams.set("q", "95");
      return `${url.href} ${width}w`;
    })
    .join(", ");
}
