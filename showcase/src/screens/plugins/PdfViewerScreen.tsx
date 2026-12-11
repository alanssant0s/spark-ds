import { useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import {
  PDF_PAGES,
  PDF_ZOOM_DEFAULT,
  PDF_ZOOM_MAX,
  PDF_ZOOM_MIN,
  PDF_ZOOM_STEP,
} from "@/data/plugins/pdf";
import { PdfPageSheet } from "./parts/PdfPageSheet";

const TOOLBAR_BUTTON =
  "inline-flex h-9 cursor-pointer items-center gap-1.5 bg-ds-ink px-3 font-ds-text text-ds-body text-ds-on-dark transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-50";

const PAGE_COUNT = PDF_PAGES.length;

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

export default function PdfViewerScreen() {
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(PDF_ZOOM_DEFAULT);

  const goTo = (next: number) => setPageNumber(clamp(next, 1, PAGE_COUNT));
  const zoomBy = (delta: number) => setZoom((current) => clamp(current + delta, PDF_ZOOM_MIN, PDF_ZOOM_MAX));

  return (
    <Card>
      <div className="text-center">
        <div className="inline-flex flex-wrap justify-center text-nowrap">
          <button type="button" className={cn(TOOLBAR_BUTTON, "rounded-s-ds-sm")} onClick={() => goTo(pageNumber - 1)} disabled={pageNumber <= 1}>
            <Icon name="tabler:arrow-left" />
            <span className="hidden sm:inline">Previous</span>
          </button>
          <button type="button" className={TOOLBAR_BUTTON} onClick={() => goTo(pageNumber + 1)} disabled={pageNumber >= PAGE_COUNT}>
            <Icon name="tabler:arrow-right" />
            <span className="hidden sm:inline">Next</span>
          </button>
          <button type="button" className={TOOLBAR_BUTTON} onClick={() => zoomBy(PDF_ZOOM_STEP)} disabled={zoom >= PDF_ZOOM_MAX}>
            <Icon name="tabler:zoom-in" />
            <span className="hidden sm:inline">Zoom In</span>
          </button>
          <button type="button" className={TOOLBAR_BUTTON} onClick={() => zoomBy(-PDF_ZOOM_STEP)} disabled={zoom <= PDF_ZOOM_MIN}>
            <Icon name="tabler:zoom-out" />
            <span className="hidden sm:inline">Zoom Out</span>
          </button>
          <button
            type="button"
            aria-label="Reset zoom to 100%"
            className={cn(TOOLBAR_BUTTON, "rounded-e-ds-sm")}
            onClick={() => setZoom(PDF_ZOOM_DEFAULT)}
          >
            {zoom}%
          </button>
          <div className="ms-3 flex">
            <input
              type="number"
              aria-label="Page number"
              min={1}
              max={PAGE_COUNT}
              value={pageNumber}
              onChange={(event) => goTo(Number(event.target.value) || 1)}
              className="h-9 w-[3.25rem] rounded-s-ds-sm border border-ds-hairline bg-ds-canvas px-2 text-center font-ds-text text-ds-body text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
            />
            <span className="flex h-9 items-center rounded-e-ds-sm border border-s-0 border-ds-hairline bg-ds-canvas-parchment/40 px-3 font-ds-text text-ds-body text-ds-ink">
              / {String(PAGE_COUNT).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex justify-center overflow-auto">
        <PdfPageSheet page={PDF_PAGES[pageNumber - 1]} pageNumber={pageNumber} zoom={zoom} />
      </div>
    </Card>
  );
}
