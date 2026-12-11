import { cn } from "@ds";

type BrowserFrameProps = {
  src: string;
  alt: string;
  className?: string;
  /** Texto exibido na barra de endereço. */
  address?: string;
};

const TRAFFIC_LIGHTS = ["bg-ds-danger", "bg-ds-warning", "bg-ds-success"] as const;

/** Moldura de navegador em volta de uma captura de tela do tema. */
export function BrowserFrame({ src, alt, className, address = "spark-ds.app" }: BrowserFrameProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas shadow-[var(--shadow-ds-product)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-ds-hairline bg-ds-surface-pearl px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          {TRAFFIC_LIGHTS.map((tone) => (
            <span key={tone} className={cn("size-2.5 rounded-full", tone)} />
          ))}
        </div>
        <span className="mx-auto rounded-ds-pill bg-ds-canvas px-4 py-0.5 font-ds-text text-ds-fine-print text-ds-ink-muted-48">
          {address}
        </span>
      </div>
      <img src={src} alt={alt} loading="lazy" className="block w-full" />
    </figure>
  );
}
