type MaintenanceIllustrationProps = { className?: string };

const WRENCH_ROTATIONS: readonly number[] = [45, -45];

/** Ilustração de manutenção (monitor com chaves cruzadas, andaime e guindaste) feita só com cores dos tokens. */
export function MaintenanceIllustration({ className }: MaintenanceIllustrationProps) {
  return (
    <svg viewBox="0 0 256 220" fill="none" role="img" aria-label="Maintenance" className={className}>
      {/* Mancha de fundo */}
      <path
        d="M40 150C28 110 52 70 96 62C124 30 178 36 198 70C226 76 238 110 226 146C214 182 150 196 110 192C70 190 46 180 40 150Z"
        className="fill-ds-success-soft"
      />
      {/* Guindaste */}
      <g className="stroke-ds-ink" strokeWidth="1.5">
        <path d="M168 24V70M150 24H214M168 24L150 36M168 24L214 36" />
        <rect x="170" y="52" width="22" height="12" rx="1" className="fill-ds-ink" />
        <path d="M212 24V60" />
        <rect x="208" y="60" width="8" height="8" className="fill-ds-ink" />
      </g>
      {/* Monitor */}
      <rect x="66" y="62" width="130" height="92" rx="6" className="fill-ds-ink" />
      <rect x="74" y="70" width="114" height="72" rx="3" className="fill-ds-success" />
      <rect x="120" y="154" width="22" height="10" className="fill-ds-ink" />
      <rect x="100" y="164" width="62" height="5" rx="2.5" className="fill-ds-ink" />
      {/* Chaves cruzadas */}
      {WRENCH_ROTATIONS.map((rotation) => (
        <g key={rotation} transform={`rotate(${rotation} 131 106)`}>
          <rect x="125" y="68" width="12" height="76" rx="5" className="fill-ds-canvas" />
          <circle cx="131" cy="72" r="11" className="fill-ds-canvas" />
          <rect x="127" y="58" width="8" height="14" className="fill-ds-success" />
        </g>
      ))}
      {/* Andaime */}
      <g className="stroke-ds-ink-muted-80" strokeWidth="1.5">
        <path d="M40 112H70M40 130H70M40 148H70M42 108V172M68 108V172M42 112L68 130M68 112L42 130M42 130L68 148M68 130L42 148" />
      </g>
      {/* Barreira listrada */}
      <g>
        <rect x="170" y="150" width="52" height="10" className="fill-ds-ink" />
        {[0, 1, 2, 3].map((stripe) => (
          <rect key={stripe} x={174 + stripe * 12} y="152" width="6" height="6" className="fill-ds-success" />
        ))}
        <path d="M176 160V172M216 160V172" className="stroke-ds-ink" strokeWidth="2" />
      </g>
      {/* Chão */}
      <path d="M30 176H232" className="stroke-ds-ink" strokeWidth="2" strokeLinecap="round" />
      <rect x="130" y="166" width="16" height="10" rx="1" className="fill-ds-ink" />
    </svg>
  );
}
