const QR_SIZE = 21;
const FINDER_SIZE = 7;
const CELL = 1;
/** Semente fixa do gerador para o padrão do QR ser o mesmo em toda renderização. */
const QR_SEED = 20250420;
const LCG_MULTIPLIER = 1664525;
const LCG_INCREMENT = 1013904223;
const LCG_MODULUS = 2 ** 32;
const FILL_THRESHOLD = 0.5;

function isFinderCell(x: number, y: number): boolean {
  const inCorner = (cx: number, cy: number) => x >= cx && x < cx + FINDER_SIZE && y >= cy && y < cy + FINDER_SIZE;
  return inCorner(0, 0) || inCorner(QR_SIZE - FINDER_SIZE, 0) || inCorner(0, QR_SIZE - FINDER_SIZE);
}

function finderFilled(x: number, y: number): boolean {
  const lx = x >= QR_SIZE - FINDER_SIZE ? x - (QR_SIZE - FINDER_SIZE) : x;
  const ly = y >= QR_SIZE - FINDER_SIZE ? y - (QR_SIZE - FINDER_SIZE) : y;
  const edge = lx === 0 || ly === 0 || lx === FINDER_SIZE - 1 || ly === FINDER_SIZE - 1;
  const core = lx >= 2 && lx <= FINDER_SIZE - 3 && ly >= 2 && ly <= FINDER_SIZE - 3;
  return edge || core;
}

function buildCells(): Array<{ x: number; y: number }> {
  const cells: Array<{ x: number; y: number }> = [];
  let state = QR_SEED;
  for (let y = 0; y < QR_SIZE; y += 1) {
    for (let x = 0; x < QR_SIZE; x += 1) {
      state = (state * LCG_MULTIPLIER + LCG_INCREMENT) % LCG_MODULUS;
      const filled = isFinderCell(x, y) ? finderFilled(x, y) : state / LCG_MODULUS > FILL_THRESHOLD;
      if (filled) cells.push({ x, y });
    }
  }
  return cells;
}

const QR_CELLS = buildCells();

/** Código de barras 2D decorativo (o Spark usa uma imagem). Padrão determinístico. */
export function QrPlaceholder({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} className={className} role="img" aria-label="Invoice QR code" shapeRendering="crispEdges">
      {QR_CELLS.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={CELL} height={CELL} className="fill-ds-ink" />
      ))}
    </svg>
  );
}

/** Assinatura manuscrita decorativa. */
export function SignaturePlaceholder({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 48" className={className} role="img" aria-label="Authorized signature" fill="none">
      <path
        d="M4 30c8-18 18-24 22-18s-8 22-2 22 14-16 20-16-4 14 2 14 12-12 18-12 2 8 8 8 14-8 22-12c6-3 14-4 18-1 4 3-4 7-12 9-9 2-20 2-28 0"
        className="stroke-ds-ink"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
