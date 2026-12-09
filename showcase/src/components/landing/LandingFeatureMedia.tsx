import { LumenMark, Text } from "@innova/design-system";

export function ThemesMedia() {
  const brands = ["Apple", "Cursor", "Linear", "Notion"];
  return (
    <div className="lp-float relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#111113] shadow-ds-product">
      <div className="absolute inset-[6%] grid grid-cols-2 gap-3 p-2 sm:grid-cols-4 sm:gap-4">
        {brands.map((name, i) => (
          <div
            key={name}
            className="flex flex-col justify-between rounded-ds-lg border border-white/10 bg-white/[0.04] p-3 sm:p-4"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div
              className="mb-4 h-8 w-8 rounded-ds-md"
              style={{
                background:
                  i === 0
                    ? "#0066cc"
                    : i === 1
                      ? "#f54e00"
                      : i === 2
                        ? "#5e6ad2"
                        : "#2383e2",
              }}
            />
            <Text variant="caption-strong" tone="on-dark">
              {name}
            </Text>
            <Text variant="fine-print" tone="muted" className="mt-1 block">
              Tema completo
            </Text>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DensityMedia() {
  return (
    <div className="lp-float relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-black/8 bg-ds-canvas shadow-ds-product">
      <div className="absolute inset-[6%] overflow-hidden rounded-[16px] border border-ds-hairline bg-ds-canvas-parchment">
        <div className="flex h-9 items-center justify-between border-b border-ds-hairline px-4">
          <div className="h-2.5 w-24 rounded-ds-pill bg-ds-ink/80" />
          <div className="flex gap-1.5">
            <span className="h-6 w-14 rounded-ds-pill bg-ds-primary/15" />
            <span className="h-6 w-16 rounded-ds-pill bg-ds-primary" />
          </div>
        </div>
        <div className="space-y-0 p-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className={`flex h-8 items-center gap-3 rounded-ds-md px-2 ${
                i === 2 ? "bg-ds-primary/8" : ""
              }`}
            >
              <span className="size-4 rounded-ds-sm bg-ds-hairline" />
              <span
                className="h-2 rounded-ds-pill bg-ds-ink/70"
                style={{ width: `${42 + ((i * 11) % 40)}%` }}
              />
              <span className="ml-auto h-5 w-12 rounded-ds-pill bg-ds-surface-pearl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ShellMedia() {
  return (
    <div className="lp-float mx-auto flex aspect-[4/5] w-full max-w-[220px] flex-col overflow-hidden rounded-[28px] border border-black/8 bg-ds-surface-pearl p-3 shadow-ds-product">
      <div className="flex flex-1 flex-col rounded-[20px] bg-ds-canvas p-4">
        <BrandMini />
        <div className="mt-5 space-y-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-8 rounded-ds-md ${i === 1 ? "bg-ds-primary/12" : "bg-ds-surface-pearl"}`}
            />
          ))}
        </div>
        <div className="mt-auto h-9 rounded-ds-pill bg-ds-primary" />
      </div>
    </div>
  );
}

export function AccentMedia() {
  return (
    <div className="lp-float mx-auto flex aspect-[4/5] w-full max-w-[220px] flex-col items-center justify-center gap-3 rounded-[28px] border border-white/10 bg-[#0c0c0e] p-6 shadow-ds-product">
      <LumenMark width={48} height={48} />
      <div className="mt-2 flex gap-2">
        {["#0A84FF", "#30D158", "#FF9F0A", "#BF5AF2"].map((c) => (
          <span
            key={c}
            className="size-7 rounded-ds-full border border-white/15"
            style={{ background: c }}
          />
        ))}
      </div>
      <Text variant="fine-print" tone="muted" className="mt-2 text-center">
        Accent vivo no documento
      </Text>
    </div>
  );
}

function BrandMini() {
  return (
    <div className="flex items-center gap-2">
      <LumenMark width={22} height={22} />
      <span className="font-ds-text text-[13px] tracking-[-0.04em]">
        <span className="font-semibold">Lumen</span>
        <span className="ml-1 opacity-45">DS</span>
      </span>
    </div>
  );
}
