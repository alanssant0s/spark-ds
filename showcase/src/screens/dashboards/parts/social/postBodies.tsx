import { useState, type ReactNode } from "react";
import { Button, RadioGroup, Radio } from "@ds";
import { Icon } from "@/components/Icon";
import { POLL_OPTIONS, type MetaLine } from "@/data/dashboards/social";
import { GalleryPhoto } from "./GalleryPhoto";
import { MediaPlaceholder } from "./MediaPlaceholder";

/** Parágrafo principal de uma publicação. */
export function PostText({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return (
    <p className={`m-0 mb-4 font-ds-text ${muted ? "text-ds-ink-muted-48" : "text-ds-ink"}`}>{children}</p>
  );
}

/** Título curto (h5) de publicações com chamada. */
export function PostTitle({ children }: { children: ReactNode }) {
  return <h5 className="m-0 mb-2.5 font-ds-text font-semibold text-ds-ink">{children}</h5>;
}

/** Grade de fotos: `split` = 1 alta + 2 empilhadas; `stack` = 1 larga + 2 lado a lado. */
export function PhotoGrid({ layout }: { layout: "split" | "stack" }) {
  if (layout === "split") {
    return (
      <div className="grid grid-cols-2 gap-1.25">
        <GalleryPhoto id={10} alt="Tall Image" className="aspect-3/4 h-full rounded-ds-xs" />
        <div className="flex flex-col gap-1.25">
          <GalleryPhoto id={2} alt="Top Right" className="aspect-4/3 rounded-ds-xs" />
          <GalleryPhoto id={3} alt="Bottom Right" className="aspect-4/3 rounded-ds-xs" />
        </div>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
      <GalleryPhoto id={5} className="h-65 rounded-ds-xs md:col-span-2" />
      <GalleryPhoto id={7} className="h-37.5 rounded-ds-xs" />
      <GalleryPhoto id={8} className="h-37.5 rounded-ds-xs" />
    </div>
  );
}

/** Vídeos incorporados (no original, iframes): blocos 16:9 com ícone de play. */
export function VideoGrid({ count }: { count: 1 | 2 }) {
  return (
    <div className={`grid grid-cols-1 gap-2.5 ${count === 2 ? "md:grid-cols-2" : ""}`}>
      {Array.from({ length: count }, (_, index) => (
        <MediaPlaceholder key={index} tile={{ icon: "tabler:player-play", tone: index === 0 ? "dark" : "secondary", aspect: "video" }} />
      ))}
    </div>
  );
}

/** Lista "Rótulo: valor" (data, horário, local…). */
export function MetaList({ lines }: { lines: MetaLine[] }) {
  return (
    <ul className="m-0 mb-4 list-disc ps-5 font-ds-text text-ds-ink">
      {lines.map((line) => (
        <li key={line.label}>
          <strong>{line.label}:</strong> {line.value}
        </li>
      ))}
    </ul>
  );
}

/** Enquete de múltipla escolha com botão de voto; `tiles` põe cada opção num bloco. */
export function PollVote({ name, tiles = false }: { name: string; tiles?: boolean }) {
  const [choice, setChoice] = useState<string | undefined>(undefined);
  return (
    <div className={tiles ? "rounded-ds-sm border border-ds-hairline bg-ds-surface-pearl/40 p-5" : undefined}>
      <RadioGroup name={name} value={choice} onValueChange={setChoice}>
        {POLL_OPTIONS.map((option) => (
          <Radio
            key={option.id}
            value={option.id}
            label={option.label}
            className={tiles ? "rounded-ds-sm bg-ds-canvas p-2.5" : undefined}
          />
        ))}
      </RadioGroup>
      <Button
        variant="primary"
        size="sm"
        className={tiles ? "mt-3 w-full rounded-full!" : "mt-4"}
        disabled={choice === undefined}
      >
        Submit Vote
      </Button>
    </div>
  );
}

/** Citação em destaque (`centered`) ou com barra lateral (`bordered`). */
export function QuoteBlock({ text, variant }: { text: string; variant: "centered" | "bordered" }) {
  const icon = <Icon name="tabler:quote" className="me-2 text-xl opacity-75" />;
  return variant === "centered" ? (
    <p className="mt-5 mb-7 text-center font-ds-text text-ds-ink">
      {icon}
      {text}
    </p>
  ) : (
    <div className="mt-5 mb-7 border-s-3 border-ds-primary ps-4">
      <p className="m-0 font-ds-text text-ds-ink-muted-48">
        {icon}
        {text}
      </p>
    </div>
  );
}
