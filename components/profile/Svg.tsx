// Renders one of the drawn SVG strings as a real <svg> element (no wrapper), so CSS that relies on
// the SVG's position (e.g. .careerpath .carrow:nth-of-type) keeps working.
const attrName: Record<string, string> = { class: "className" };

export function RawSvg({ src, style }: { src: string; style?: React.CSSProperties }) {
  const m = src.match(/^\s*<svg([^>]*)>([\s\S]*)<\/svg>\s*$/);
  if (!m) return null;
  const props: Record<string, string> = {};
  for (const [, name, value] of m[1].matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)) props[attrName[name] ?? name] = value;
  return <svg {...props} style={style} dangerouslySetInnerHTML={{ __html: m[2] }} />;
}
