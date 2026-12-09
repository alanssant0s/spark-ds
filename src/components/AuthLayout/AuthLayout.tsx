import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { BrandLockup } from "../LumenLogo";
import { Text } from "../Text";

export type AuthLayoutProps = {
  title: string;
  subtitle?: string;
  /** Clique na logo → home (ex.: landing). */
  onLogoClick?: () => void;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function AuthLayout({
  title,
  subtitle,
  onLogoClick,
  children,
  footer,
  className,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-[calc(100vh-44px)] items-center justify-center bg-ds-canvas-parchment px-6 py-16">
      <div
        className={cn(
          "w-full max-w-md rounded-ds-lg border border-ds-hairline bg-ds-canvas p-8",
          className,
        )}
      >
        <BrandLockup size={32} className="mb-6" onClick={onLogoClick} />
        <Text variant="display-md">{title}</Text>
        {subtitle ? (
          <Text variant="body" tone="muted-80" className="mt-2">
            {subtitle}
          </Text>
        ) : null}
        <div className="mt-8 space-y-4">{children}</div>
        {footer ? <div className="mt-6">{footer}</div> : null}
      </div>
    </div>
  );
}
