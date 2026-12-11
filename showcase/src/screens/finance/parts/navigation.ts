/** Navega para outra tela do showcase (roteamento por hash: `#<slug>`). */
export function goToScreen(slug: string): void {
  window.location.hash = slug;
}
