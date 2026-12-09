import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";
import { Link } from "../Link";

export type StoreCardAction =
  | { label: string; href: string; onClick?: never }
  | { label: string; onClick: () => void; href?: never };

export type StoreCardProps = HTMLAttributes<HTMLElement> & {
  title: string;
  price?: string;
  image?: ReactNode;
  action?: StoreCardAction;
};

export function StoreCard({
  title,
  price,
  image,
  action,
  className,
  ...props
}: StoreCardProps) {
  return (
    <article
      className={cn(
        "rounded-ds-lg border border-ds-hairline bg-ds-canvas p-ds-lg",
        className,
      )}
      {...props}
    >
      {image ? (
        <div className="mb-ds-sm overflow-hidden rounded-ds-sm [&_img]:aspect-square [&_img]:w-full [&_img]:object-contain">
          {image}
        </div>
      ) : null}

      <Text variant="body-strong" as="h3">
        {title}
      </Text>

      {price ? (
        <Text variant="body" className="mt-1">
          {price}
        </Text>
      ) : null}

      {action ? (
        action.onClick ? (
          <button
            type="button"
            onClick={action.onClick}
            className="mt-ds-xs inline-block font-ds-text text-ds-body font-normal leading-[1.47] tracking-[-0.374px] text-ds-primary transition-opacity active:opacity-70"
          >
            {action.label}
          </button>
        ) : (
          <Link href={action.href} className="mt-ds-xs inline-block">
            {action.label}
          </Link>
        )
      ) : null}
    </article>
  );
}
