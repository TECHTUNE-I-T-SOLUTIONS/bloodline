const ALLOWED_TAGS = new Set([
  "p", "h1", "h2", "h3", "h4", "h5", "h6", "strong", "em", "u", "b", "i",
  "ul", "ol", "li", "blockquote", "a", "img", "video", "audio", "source", "br", "div", "span",
]);

export function sanitizeHtml(input: string): string {
  // Remove script/style/iframe tags entirely
  let html = input.replace(/<(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\/\1>/gi, "");
  html = html.replace(/<(script|style|iframe|object|embed)[^>]*\/?>/gi, "");

  // Strip on* attributes and javascript: urls
  html = html.replace(/\s+on\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  html = html.replace(/(href|src)\s*=\s*"\s*javascript:[^"]*"/gi, '$1="#"');
  html = html.replace(/(href|src)\s*=\s*'\s*javascript:[^']*'/gi, "$1='#'");

  // Remove disallowed tags (keep their text content)
  html = html.replace(/<\/?([a-z0-9-]+)([^>]*)>/gi, (match, tag, attrs) => {
    const t = tag.toLowerCase();
    if (!ALLOWED_TAGS.has(t)) return "";
    // For allowed tags, strip unknown attributes except a safe allowlist
    const safeAttrs = attrs.replace(/\s+([a-z-]+)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, (m: string, name: string) => {
      const n = name.toLowerCase();
      const allowedAttrs = new Set(["href", "src", "alt", "title", "controls", "class", "style", "width", "height"]);
      if (!allowedAttrs.has(n)) return "";
      return m;
    });
    if (t === "br" || t === "img" || t === "source") {
      return `<${t}${safeAttrs} />`.replace(" />", "/>").replace("//>", "/>");
    }
    return `<${t}${safeAttrs}>`;
  });

  return html;
}
