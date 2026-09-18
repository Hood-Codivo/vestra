const ALLOWED_TAGS = new Set([
  "P", "STRONG", "B", "EM", "I", "U", "BR", "HR", "H1", "H2", "H3", "H4",
  "UL", "OL", "LI", "A", "SPAN", "BLOCKQUOTE",
  "TABLE", "THEAD", "TBODY", "TR", "TH", "TD",
]);
const DROP_WITH_CONTENT = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "NOSCRIPT", "TEMPLATE"]);

// The investment memo is rich HTML authored on GetEquity. It is parsed into an
// inert document and rebuilt from an allowlist, so nothing executable survives.
export function sanitizeHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");

  const clean = (parent: Node) => {
    for (const child of Array.from(parent.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) continue;
      if (child.nodeType !== Node.ELEMENT_NODE) {
        child.parentNode?.removeChild(child);
        continue;
      }

      const el = child as Element;
      if (DROP_WITH_CONTENT.has(el.tagName)) {
        el.remove();
        continue;
      }

      clean(el);

      if (!ALLOWED_TAGS.has(el.tagName)) {
        el.replaceWith(...Array.from(el.childNodes));
        continue;
      }

      for (const attr of Array.from(el.attributes)) {
        const isSafeLink = el.tagName === "A" && attr.name === "href" && /^(https?:|mailto:)/i.test(attr.value.trim());
        if (!isSafeLink) el.removeAttribute(attr.name);
      }
      if (el.tagName === "A") {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    }
  };

  clean(doc.body);
  return doc.body.innerHTML;
}
