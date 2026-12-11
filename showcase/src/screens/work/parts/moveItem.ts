/** Move `itemId` para antes de `beforeId` (ou para o fim, se `beforeId` for `null`). */
export function moveBefore<T extends { id: string }>(items: readonly T[], itemId: string, beforeId: string | null): T[] {
  const moving = items.find((item) => item.id === itemId);
  if (!moving || itemId === beforeId) return [...items];
  const rest = items.filter((item) => item.id !== itemId);
  const index = beforeId === null ? rest.length : rest.findIndex((item) => item.id === beforeId);
  const target = index < 0 ? rest.length : index;
  return [...rest.slice(0, target), moving, ...rest.slice(target)];
}
