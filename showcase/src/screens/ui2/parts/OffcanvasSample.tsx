import { OFFCANVAS_LISTS, OFFCANVAS_LIST_HEADING, OFFCANVAS_TEXT } from "@/data/ui2/offcanvas";

/** Texto e listas de exemplo dentro dos offcanvas. */
export function OffcanvasSample({ singleList = false }: { singleList?: boolean }) {
  const lists = singleList ? OFFCANVAS_LISTS.slice(0, 1) : OFFCANVAS_LISTS;
  return (
    <>
      <div>{OFFCANVAS_TEXT}</div>
      <h5 className="mt-5 mb-2 font-semibold">{OFFCANVAS_LIST_HEADING}</h5>
      {lists.map((items) => (
        <ul key={items[0]} className="mb-4 list-disc ps-5">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ))}
    </>
  );
}
