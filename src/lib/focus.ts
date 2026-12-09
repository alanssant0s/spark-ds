/** Focus without scrolling the document — critical for portaled menus. */
export function focusWithoutScroll(element: HTMLElement | null | undefined) {
  element?.focus({ preventScroll: true });
}

/**
 * Scroll an option into view inside its overflow container only.
 * Avoids `scrollIntoView`, which also scrolls the page (and jumps to the
 * bottom when the list is portaled to `document.body` before it is fixed).
 */
export function scrollChildIntoContainer(
  container: HTMLElement | null | undefined,
  child: HTMLElement | null | undefined,
) {
  if (!container || !child) return;

  const containerTop = container.scrollTop;
  const containerBottom = containerTop + container.clientHeight;
  const childTop = child.offsetTop;
  const childBottom = childTop + child.offsetHeight;

  if (childTop < containerTop) {
    container.scrollTop = childTop;
    return;
  }

  if (childBottom > containerBottom) {
    container.scrollTop = childBottom - container.clientHeight;
  }
}
