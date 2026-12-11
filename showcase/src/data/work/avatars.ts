/** Quantidade de fotos em `public/images/users/user-N.jpg`. */
const PHOTO_COUNT = 10;

/** Soma dos códigos dos caracteres: hash estável (sem aleatoriedade) para a mesma pessoa sempre ter a mesma foto. */
function stableHash(text: string): number {
  return Array.from(text).reduce((sum, char) => sum + (char.codePointAt(0) ?? 0), 0);
}

/** Caminho da foto de perfil do tema Spark para o nome informado. */
export function memberPhotoSrc(name: string): string {
  const photo = (stableHash(name) % PHOTO_COUNT) + 1;
  return `${import.meta.env.BASE_URL}images/users/user-${photo}.jpg`;
}
