/** Lets Unsplash resize and re-encode its own photos; local files are served as they are. */
export default function loader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  return src.startsWith("https://images.unsplash.com/")
    ? `${src}?auto=format&fit=crop&w=${width}&q=${quality ?? 70}`
    : `${src}?w=${width}`;
}
