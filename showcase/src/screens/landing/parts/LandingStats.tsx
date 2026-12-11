import { LANDING_STATS } from "../data";
import { LANDING_CONTAINER } from "./Section";

/** Faixa com os números do projeto (telas, componentes, marcas, temas). */
export function LandingStats() {
  return (
    <section className="border-y border-ds-hairline bg-ds-canvas py-10">
      <dl className={`${LANDING_CONTAINER} grid grid-cols-2 gap-8 text-center md:grid-cols-4`}>
        {LANDING_STATS.map((stat) => (
          <div key={stat.label}>
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-ds-secondary text-4xl font-bold text-ds-primary tabular-nums">{stat.value}</dd>
            <p className="mt-1 font-ds-text text-ds-body text-ds-ink-muted-80" aria-hidden>
              {stat.label}
            </p>
          </div>
        ))}
      </dl>
    </section>
  );
}
