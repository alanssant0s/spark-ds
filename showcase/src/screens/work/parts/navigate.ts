/** Navegação por hash do showcase (`#<slug>`). */
export function goTo(slug: string): void {
  window.location.hash = slug;
}
