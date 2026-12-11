import { Icon } from "@/components/Icon";

export type MapPlaceholderProps = {
  /** Lugar mostrado no marcador (o Spark incorpora um mapa do Google). */
  place: string;
};

/** Bloco de mapa sem requisição externa: grade suave e marcador central. */
export function MapPlaceholder({ place }: MapPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Map of ${place}`}
      className="relative flex h-90 items-center justify-center overflow-hidden rounded-ds-sm bg-ds-info-soft"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-ds-hairline)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-ds-hairline)_1px,transparent_1px)] bg-[length:3rem_3rem] opacity-70"
      />
      <div className="relative flex flex-col items-center gap-2">
        <Icon name="tabler:map-pin-filled" className="size-10 text-ds-danger" />
        <span className="rounded-ds-sm bg-ds-canvas px-3 py-1 font-ds-text text-ds-caption font-semibold text-ds-ink shadow-sm">
          {place}
        </span>
      </div>
    </div>
  );
}
