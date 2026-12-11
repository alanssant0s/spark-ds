import { Tooltip } from "@ds";
import { Icon } from "@/components/Icon";

export type InfoHintProps = {
  text: string;
};

/** Ícone "i" ao lado do título do cartão, com tooltip. */
export function InfoHint({ text }: InfoHintProps) {
  return (
    <Tooltip content={text}>
      <button
        type="button"
        aria-label={text}
        className="inline-flex cursor-pointer appearance-none items-center border-0 bg-transparent p-0 align-middle text-ds-ink-muted-48"
      >
        <Icon name="tabler:info-circle" />
      </button>
    </Tooltip>
  );
}
