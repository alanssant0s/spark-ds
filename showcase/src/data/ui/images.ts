import type { Tone } from "./tones";

export type AvatarSize = 6 | 8 | 9 | 11 | 12;

export type AvatarSizeSpec = {
  size: AvatarSize;
  /** Iniciais exibidas nas variantes de texto. */
  initials: string;
};

export const AVATAR_SIZES: readonly AvatarSizeSpec[] = [
  { size: 6, initials: "xs" },
  { size: 8, initials: "sm" },
  { size: 9, initials: "md" },
  { size: 11, initials: "LG" },
  { size: 12, initials: "XL" },
];

export type ImageShapeSpec = {
  /** Classes de forma e de moldura (strings completas para o Tailwind). */
  className: string;
  centered: boolean;
};

/** Imagem de estoque: ocupa a coluna, proporção 1200×750 do Spark. */
const STOCK_IMAGE = "w-full aspect-[1200/750]";
/** Foto de usuário: 150×150 natural (160 com moldura `p-1` + borda). */
const USER_IMAGE = "size-37.5";
const USER_IMAGE_FRAMED = "size-40";
const FRAME = "border border-ds-hairline bg-ds-surface-pearl p-1";

export const IMAGE_SHAPES: readonly ImageShapeSpec[] = [
  { className: STOCK_IMAGE, centered: false },
  { className: `${STOCK_IMAGE} rounded-ds-xs`, centered: false },
  { className: `${USER_IMAGE} rounded-ds-xs`, centered: true },
  { className: `${USER_IMAGE} rounded-full`, centered: true },
  { className: `${STOCK_IMAGE} rounded-ds-xs ${FRAME}`, centered: false },
  { className: `${USER_IMAGE_FRAMED} rounded-full ${FRAME}`, centered: true },
];

/** Item de um grupo de avatares empilhados. */
export type AvatarGroupMember =
  | { kind: "photo"; seed: number }
  | { kind: "solid"; tone: Tone; label: string }
  | { kind: "soft"; tone: Tone; label: string };

export type AvatarGroupSpec = {
  size: AvatarSize;
  members: readonly AvatarGroupMember[];
};

const photos = (...seeds: readonly number[]): readonly AvatarGroupMember[] =>
  seeds.map((seed) => ({ kind: "photo", seed }));

const LETTER_TONES: readonly { label: string; tone: Tone }[] = [
  { label: "D", tone: "danger" },
  { label: "K", tone: "primary" },
  { label: "H", tone: "secondary" },
  { label: "L", tone: "warning" },
  { label: "G", tone: "info" },
];

export const AVATAR_GROUPS: readonly AvatarGroupSpec[] = [
  { size: 8, members: photos(0, 1, 2, 3, 4) },
  { size: 9, members: LETTER_TONES.map(({ label, tone }) => ({ kind: "solid", tone, label })) },
  { size: 11, members: LETTER_TONES.map(({ label, tone }) => ({ kind: "soft", tone, label })) },
  {
    size: 12,
    members: [
      { kind: "photo", seed: 5 },
      { kind: "solid", tone: "info", label: "D" },
      { kind: "photo", seed: 2 },
      { kind: "photo", seed: 1 },
      { kind: "solid", tone: "danger", label: "9+" },
    ],
  },
];
