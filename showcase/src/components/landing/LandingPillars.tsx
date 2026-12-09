import { Text } from "@innova/design-system";

const PILLARS = [
  {
    label: "Tipografia",
    value: "SF Pro · escala viva",
    detail:
      "Display com tracking negativo. Body 17px. Cada brand troca a família — a hierarquia permanece.",
  },
  {
    label: "Componentes",
    value: "React + TypeScript",
    detail:
      "Button, Table, Modal, AppShell, Auth, CommandSearch — tipados, densos e reutilizáveis.",
  },
  {
    label: "Temas",
    value: "Multi-brand",
    detail:
      "Apple, Cursor, Linear, Notion e mais. Accent e tema (light / dark / semi-dark) no documento.",
  },
] as const;

export function LandingPillars() {
  return (
    <section
      id="pilares"
      className="lp-reveal border-y border-ds-hairline bg-ds-canvas px-6 py-ds-xxl md:px-20"
    >
      <div className="mx-auto mb-ds-xl max-w-[980px] text-center">
        <Text variant="display-lg">Feito para construir rápido. Sem parecer genérico.</Text>
        <Text variant="lead" className="mx-auto mt-ds-xs max-w-[40ch]">
          Lumen DS entrega o que o time precisa amanhã — e o que o produto precisa daqui a um ano.
        </Text>
      </div>
      <div className="mx-auto grid max-w-[980px] gap-10 md:grid-cols-3">
        {PILLARS.map((item) => (
          <div key={item.label} className="text-center md:text-left">
            <Text
              variant="caption-strong"
              tone="muted-80"
              className="mb-2 block"
            >
              {item.label}
            </Text>
            <Text variant="tagline">{item.value}</Text>
            <Text variant="body" tone="muted-80" className="mt-2">
              {item.detail}
            </Text>
          </div>
        ))}
      </div>
    </section>
  );
}
