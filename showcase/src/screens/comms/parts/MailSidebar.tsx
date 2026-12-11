import { MAIL_FOLDERS, MAIL_LABELS } from "@/data/comms/emails";
import { NavListItem } from "./NavListItem";
import { TEXT_2XS_CLASS } from "./typography";
import { toneButtonClass } from "./ToneButton";
import { TONE_TEXT_CLASS } from "./UserAvatar";

export type MailSidebarProps = {
  /** Texto do botão principal (`Compose` ou `Back to Inbox`). */
  primaryLabel: string;
  /** Hash de destino do botão principal. */
  primaryHref: string;
  activeFolderId?: string;
};

const COUNT_CLASS = {
  danger: "bg-ds-danger/15 text-ds-danger",
  secondary: "bg-ds-secondary/15 text-ds-secondary",
};

/** Barra lateral do app de e-mail: botão principal, pastas e etiquetas. */
export function MailSidebar({ primaryLabel, primaryHref, activeFolderId = "inbox" }: MailSidebarProps) {
  return (
    <div className="p-5">
      <a href={primaryHref} className={toneButtonClass({ tone: "danger", block: true })}>
        {primaryLabel}
      </a>
      <nav aria-label="Mail folders" className="mt-5 flex flex-col">
        {MAIL_FOLDERS.map((folder) => (
          <NavListItem
            key={folder.id}
            icon={folder.icon}
            label={folder.label}
            active={folder.id === activeFolderId}
            trailing={
              folder.count ? (
                <span
                  className={[
                    `ms-auto inline-flex items-center rounded-ds-full px-2 py-0.5 ${TEXT_2XS_CLASS} font-semibold leading-none`,
                    COUNT_CLASS[folder.countTone ?? "danger"],
                  ].join(" ")}
                >
                  {folder.count}
                </span>
              ) : undefined
            }
          />
        ))}
      </nav>
      <div className="mt-2.5">
        <div className="px-3 py-2 text-ds-caption font-medium tracking-wider text-ds-ink">Labels</div>
        {MAIL_LABELS.map((label) => (
          <NavListItem
            key={label.id}
            icon="tabler:chart-donut"
            label={label.label}
            small
            iconClassName={TONE_TEXT_CLASS[label.tone]}
          />
        ))}
      </div>
    </div>
  );
}
