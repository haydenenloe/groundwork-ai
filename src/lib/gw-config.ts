/**
 * The call-to-action target.
 * "#book" scrolls to the final section. http(s) URLs open in a new tab.
 */
export type GwConfig = {
  bookingUrl: string
}

export const gwConfig: GwConfig = {
  bookingUrl: "#book",
}

export function bookingAnchor(url: string = gwConfig.bookingUrl): {
  href: string
  target?: "_blank"
  rel?: "noopener"
} {
  const href = url || "#book"
  if (/^https?:/.test(href)) {
    return { href, target: "_blank", rel: "noopener" }
  }
  return { href }
}
