import type { OrderTimelineStep } from "@/data/ecommerce/orders";
import { TEXT_2XS_CLASS } from "./tones";

/** Trilho de rastreio do Paces: horário à direita da coluna esquerda, marcador no eixo tracejado e detalhes à direita. */
export function ShippingTimeline({ steps, trackingNo }: { steps: readonly OrderTimelineStep[]; trackingNo: string }) {
  return (
    <ol className="m-0 list-none p-0">
      {steps.map((step, index) => (
        <li key={step.id} className="flex gap-x-5">
          <div className="w-15 text-end md:w-25">
            <span className="leading-normal text-ds-ink-muted-48">{step.when}</span>
          </div>
          <div className="relative -ms-px after:absolute after:start-1/2 after:top-4 after:bottom-0 after:w-px after:border-e after:border-dashed after:border-ds-hairline last:after:hidden">
            <div className="relative z-10 flex items-center justify-center">
              <div className={`size-3.5 rounded-full ${step.done ? "bg-ds-success" : "bg-ds-canvas-parchment"}`} />
            </div>
          </div>
          <div className={`flex-1 ${index === steps.length - 1 ? "" : "pb-15"}`}>
            <h5 className="mb-1.25 font-ds-secondary text-sm leading-normal font-medium text-ds-ink">{step.title}</h5>
            <p className="mb-1.25 leading-normal text-ds-ink-muted-48">{step.description}</p>
            <p className={`mb-1.25 text-ds-ink-muted-48 ${index === 0 ? "text-xs leading-normal" : TEXT_2XS_CLASS}`}>
              Tracking No: <a href="#apps-ecommerce-order-details" className="text-ds-primary underline">{trackingNo}</a>
            </p>
            <span className="text-xs leading-normal font-semibold text-ds-ink">{step.agent}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
