import { PDF_PAGE_ASPECT, PDF_PAGE_WIDTH_PX, type PdfPage } from "@/data/plugins/pdf";

type PdfPageSheetProps = {
  page: PdfPage;
  pageNumber: number;
  /** Zoom em %, 100 = largura base. */
  zoom: number;
};

const PERCENT = 100;

/** Página de exemplo construída com tokens (barras no lugar do texto). */
export function PdfPageSheet({ page, pageNumber, zoom }: PdfPageSheetProps) {
  const width = (PDF_PAGE_WIDTH_PX * zoom) / PERCENT;
  return (
    <div
      role="img"
      aria-label={`Document page ${pageNumber}`}
      className="flex shrink-0 flex-col gap-4 rounded-ds-lg border border-ds-hairline bg-ds-canvas p-[8%] shadow-ds-product"
      style={{ width, height: width * PDF_PAGE_ASPECT }}
    >
      <div className="h-[3%] rounded-ds-xs bg-ds-ink-muted-80" style={{ width: `${page.titleWidth}%` }} />
      {page.paragraphs.map((lines, paragraphIndex) => (
        <div key={paragraphIndex} className="flex flex-col gap-[0.9%]">
          {lines.map((lineWidth, lineIndex) => (
            <div
              key={lineIndex}
              className="h-1.5 rounded-ds-xs bg-ds-surface-pearl"
              style={{ width: `${lineWidth}%` }}
            />
          ))}
        </div>
      ))}
      {page.hasFigure ? <div className="min-h-0 flex-1 rounded-ds-sm bg-ds-primary-soft" /> : null}
      <div className="mt-auto text-end font-ds-text text-ds-fine-print text-ds-ink-muted-48">{pageNumber}</div>
    </div>
  );
}
