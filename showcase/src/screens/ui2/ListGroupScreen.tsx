import { Checkbox, Radio } from "@ds";
import { cn } from "@ds/lib/cn";
import {
  ACTIVE_ITEMS,
  BADGE_ITEMS,
  BASIC_ITEMS,
  CONTEXTUAL_ITEMS,
  CUSTOM_CONTENT_ITEMS,
  FLUSH_ITEMS,
  HORIZONTAL_GROUPS,
  LINK_ITEMS,
  NUMBERED_ITEMS,
} from "@/data/ui2/listGroup";
import { CardGrid } from "./parts/CardGrid";
import { CountBadge } from "./parts/CountBadge";
import { ListBox, ListRow, listRowClass } from "./parts/ListRows";
import { PlaceholderLink } from "./parts/PlaceholderLink";
import { toneHoverSoft40, toneSoftSurface } from "./parts/tones";
import { UiCard } from "./parts/UiCard";

/** `.form-check-label` do Spark é semibold. */
const FORM_LABEL = "font-semibold";
const CONTEXTUAL_ROW = "block border border-t-0 px-4 py-2.5";
const NEUTRAL_ROW = "border-ds-hairline";

export default function ListGroupScreen() {
  return (
    <CardGrid columns={3}>
      <UiCard
        title="Basic Example"
        description="The basic list group starts as a simple unordered list with list items. You can extend it using the options below or customize it further to suit your needs."
      >
        <ListBox>
          {BASIC_ITEMS.map((label) => (
            <ListRow key={label}>{label}</ListRow>
          ))}
        </ListBox>
      </UiCard>

      <UiCard title="Active Items" description="Use the active state to highlight the currently selected item in the list.">
        <ListBox>
          {ACTIVE_ITEMS.map((label, index) => (
            <ListRow key={label} state={index === 0 ? "active" : "default"}>
              {label}
            </ListRow>
          ))}
        </ListBox>
      </UiCard>

      <UiCard
        title="Disabled Items"
        description="Use the disabled state to visually indicate that a list item is unavailable or inactive."
      >
        <ListBox>
          {BASIC_ITEMS.map((label, index) => (
            <ListRow key={label} state={index === 0 ? "disabled" : "default"}>
              {label}
            </ListRow>
          ))}
        </ListBox>
      </UiCard>

      <UiCard
        title="Links and Buttons"
        description="Use interactive elements to create actionable list items that support hover, active, and disabled states."
      >
        <ListBox>
          {LINK_ITEMS.map(({ label, as, state }) =>
            as === "a" ? (
              <PlaceholderLink
                key={label}
                className={listRowClass({ state, interactive: true })}
                aria-disabled={state === "disabled" || undefined}
              >
                {label}
              </PlaceholderLink>
            ) : (
              <button key={label} type="button" className={listRowClass({ state, interactive: true, className: "w-full" })}>
                {label}
              </button>
            ),
          )}
        </ListBox>
      </UiCard>

      <UiCard
        title="Flush"
        description="Remove borders and rounded corners to allow list items to sit flush against the edges of their parent container, such as inside cards."
      >
        <ListBox bordered={false} className="divide-y-0">
          {FLUSH_ITEMS.map((label) => (
            <ListRow key={label}>{label}</ListRow>
          ))}
        </ListBox>
      </UiCard>

      <UiCard
        title="Horizontal"
        description="You can display list items horizontally instead of vertically. This layout can be applied across all screen sizes or enabled only at specific breakpoints."
      >
        <div className="flex flex-col items-start gap-5">
          {HORIZONTAL_GROUPS.map((group) => (
            <ul
              key={group.join("-")}
              className="m-0 inline-flex list-none divide-x divide-ds-hairline rounded-ds-xs border border-ds-hairline p-0 font-ds-text text-ds-body text-ds-ink"
            >
              {group.map((label) => (
                <li key={label} className="px-4 py-2.5">
                  {label}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </UiCard>

      <UiCard title="Contextual Classes" description="Use contextual classes to style list items with a stateful background and color.">
        <ul className="m-0 list-none rounded-ds-xs border border-ds-hairline p-0 font-ds-text text-ds-body text-ds-ink">
          {CONTEXTUAL_ITEMS.map(({ label, tone }) => (
            <li key={label} className={cn(CONTEXTUAL_ROW, tone ? toneSoftSurface[tone] : NEUTRAL_ROW)}>
              {label}
            </li>
          ))}
        </ul>
      </UiCard>

      <UiCard
        title="Contextual Classes with Link"
        description="Use contextual classes to style list items with a stateful background and color."
      >
        <div className="rounded-ds-xs border border-ds-hairline font-ds-text text-ds-body text-ds-ink">
          {CONTEXTUAL_ITEMS.map(({ label, tone }) => (
            <PlaceholderLink
              key={label}
              className={cn(
                CONTEXTUAL_ROW,
                tone ? cn(toneSoftSurface[tone], "text-inherit", toneHoverSoft40[tone]) : NEUTRAL_ROW,
              )}
            >
              {label}
            </PlaceholderLink>
          ))}
        </div>
      </UiCard>

      <UiCard
        title="Custom Content"
        description="Add nearly any HTML within, even for linked list groups like the one below, with the help of flexbox utilities."
      >
        <ListBox>
          {CUSTOM_CONTENT_ITEMS.map((item, index) => (
            <PlaceholderLink
              key={item.id}
              className={cn(
                "block px-4 py-2.5",
                index === 0 ? "bg-ds-canvas-parchment" : "hover:bg-ds-canvas-parchment focus:bg-ds-canvas-parchment",
              )}
            >
              <span className="flex items-center justify-between">
                <h5 className="mb-2 font-ds-secondary text-ds-body font-medium text-ds-ink">{item.heading}</h5>
                <small className="text-[11px]">{item.age}</small>
              </span>
              <p className="mb-1">{item.text}</p>
              <small className="text-[11px]">{item.note}</small>
            </PlaceholderLink>
          ))}
        </ListBox>
      </UiCard>

      <UiCard
        title="With Badges"
        description="Add badges to any list group item to show unread counts, activity, and more with the help of some utilities."
      >
        <ListBox>
          {BADGE_ITEMS.map(({ label, count, tone }) => (
            <ListRow key={label} className="justify-between">
              {label}
              <CountBadge tone={tone}>{count}</CountBadge>
            </ListRow>
          ))}
        </ListBox>
      </UiCard>

      <UiCard
        title="Checkboxes and Radios"
        description="You can place checkboxes and radio buttons inside list items and customize them as needed. For accessibility, be sure to provide proper labels so assistive technologies can interpret them correctly."
      >
        <ListBox>
          <ListRow>
            <Checkbox label={<span className={FORM_LABEL}>Subscribe to newsletter</span>} />
          </ListRow>
          <ListRow>
            <Checkbox label={<span className={FORM_LABEL}>Accept terms and conditions</span>} />
          </ListRow>
        </ListBox>
        <ListBox className="mt-3">
          <ListRow>
            <Radio name="notificationOptions" label={<span className={FORM_LABEL}>Notify by Email</span>} defaultChecked />
          </ListRow>
          <ListRow>
            <Radio name="notificationOptions" label={<span className={FORM_LABEL}>Notify by SMS</span>} />
          </ListRow>
        </ListBox>
      </UiCard>

      <UiCard
        title="Numbered"
        description="List numbers are automatically generated and styled using a built-in counting system, ensuring consistent numbering and alignment for each item."
      >
        <ListBox>
          {NUMBERED_ITEMS.map(({ title, description, count }, index) => (
            <ListRow key={title} className="items-start justify-between">
              <span className="flex gap-3">
                <span>{index + 1}.</span>
                <span>
                  <span className="block font-bold text-ds-ink">{title}</span>
                  {description}
                </span>
              </span>
              <CountBadge tone="primary">{count}</CountBadge>
            </ListRow>
          ))}
        </ListBox>
      </UiCard>
    </CardGrid>
  );
}
