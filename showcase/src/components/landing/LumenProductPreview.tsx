import { BrandLockup, Text } from "@innova/design-system";

/** Mock do shell Lumen — âncora visual do hero. */
export function LumenProductPreview() {
  return (
    <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-ds-canvas-parchment shadow-ds-product ring-1 ring-black/5">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_18%,#ffffff_0%,transparent_52%),radial-gradient(ellipse_at_82%_72%,#e8e8ed_0%,transparent_48%)]"
      />
      <div className="absolute inset-x-[7%] top-[11%] bottom-[9%] overflow-hidden rounded-[18px] border border-black/8 bg-ds-canvas shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
        <div className="flex h-10 items-center gap-2 border-b border-ds-hairline bg-ds-surface-pearl px-4">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-ds-text text-[11px] text-ds-ink-muted-48">
            lumen.ds
          </span>
        </div>
        <div className="grid h-[calc(100%-2.5rem)] grid-cols-[168px_1fr]">
          <aside className="hidden border-r border-ds-hairline bg-ds-surface-black p-3.5 text-ds-on-dark sm:block">
            <BrandLockup size={22} className="mb-5 text-ds-on-dark" />
            {[88, 64, 72, 52, 68].map((w, i) => (
              <div
                key={i}
                className={`mb-2.5 h-7 rounded-ds-md px-2 ${
                  i === 0 ? "bg-white/12" : "bg-transparent"
                }`}
              >
                <div
                  className={`mt-2.5 h-2 rounded-ds-pill ${
                    i === 0 ? "bg-white/70" : "bg-white/25"
                  }`}
                  style={{ width: w }}
                />
              </div>
            ))}
          </aside>
          <div className="space-y-4 overflow-hidden p-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <Text variant="caption-strong" className="block">
                  Dashboard
                </Text>
                <Text variant="fine-print" tone="muted-48" className="mt-1 block">
                  Densidade operacional · tokens vivos
                </Text>
              </div>
              <div className="hidden h-8 w-24 rounded-ds-pill bg-ds-primary sm:block" />
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="aspect-[5/3] rounded-ds-lg border border-ds-hairline bg-ds-surface-pearl p-3"
                >
                  <div
                    className="mb-2 h-1.5 w-10 rounded-ds-pill"
                    style={{
                      background:
                        i % 3 === 0
                          ? "var(--color-ds-primary, #0066cc)"
                          : "rgba(29,29,31,0.18)",
                    }}
                  />
                  <div className="h-2 w-[70%] rounded-ds-pill bg-ds-ink/80" />
                  <div className="mt-2 h-1.5 w-full rounded-ds-pill bg-ds-hairline" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
