import { useMemo, useState } from "react";
import { Card, Checkbox, SearchInput } from "@ds";
import { Icon } from "@/components/Icon";
import { INBOX_MAILS, type MailSummary } from "@/data/comms/emails";
import { IconTipButton } from "./parts/IconTipButton";
import { MailLayout } from "./parts/MailLayout";
import { UserAvatar } from "./parts/UserAvatar";

type MailAction = { id: string; icon: string; label: string };

const TOOLBAR_ACTIONS: MailAction[] = [
  { id: "delete", icon: "tabler:trash", label: "Delete" },
  { id: "read", icon: "tabler:mail-opened", label: "Mark as Read" },
  { id: "tag", icon: "tabler:tag", label: "Tag" },
  { id: "archive", icon: "tabler:archive", label: "Archive" },
  { id: "move", icon: "tabler:folder", label: "Move to Folder" },
  { id: "forward", icon: "tabler:mail-forward", label: "Forward" },
  { id: "snooze", icon: "tabler:clock-pause", label: "Snooze" },
  { id: "important", icon: "tabler:alert-circle", label: "Mark as Important" },
];

export default function EmailInboxScreen() {
  const [mails, setMails] = useState<MailSummary[]>(INBOX_MAILS);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return mails;
    return mails.filter((mail) => `${mail.sender} ${mail.subject} ${mail.preview}`.toLowerCase().includes(needle));
  }, [mails, query]);

  const allSelected = visible.length > 0 && visible.every((mail) => selected.has(mail.id));

  const toggleSelected = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAll = () => setSelected(allSelected ? new Set() : new Set(visible.map((mail) => mail.id)));

  const patchMail = (id: string, patch: Partial<MailSummary>) =>
    setMails((current) => current.map((mail) => (mail.id === id ? { ...mail, ...patch } : mail)));

  const runAction = (actionId: string) => {
    if (selected.size === 0) return;
    if (actionId === "delete") setMails((current) => current.filter((mail) => !selected.has(mail.id)));
    if (actionId === "read") setMails((current) => current.map((mail) => (selected.has(mail.id) ? { ...mail, read: true } : mail)));
    setSelected(new Set());
  };

  const searchField = (
    <SearchInput
      size="sm"
      className="w-56"
      placeholder="Search mails..."
      aria-label="Search mails"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
    />
  );

  return (
    <MailLayout primaryLabel="Compose" primaryHref="#apps-email-compose">
      {(paneToggle) => (
        <Card flush className="h-full rounded-none lg:rounded-ds-lg" bodyClassName="flex min-h-0 flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-ds-hairline px-5 py-3.75 lg:hidden">
            {paneToggle}
            {searchField}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-ds-hairline px-5 py-3.75">
            <div className="flex flex-wrap items-center gap-1.25">
              <Checkbox aria-label="Select all mails" checked={allSelected} onChange={toggleAll} className="me-6" />
              {TOOLBAR_ACTIONS.map((action) => (
                <IconTipButton key={action.id} icon={action.icon} label={action.label} onClick={() => runAction(action.id)} />
              ))}
            </div>
            <div className="hidden lg:block">{searchField}</div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <table className="w-full border-collapse text-left">
              <tbody>
                {visible.map((mail) => (
                  <tr
                    key={mail.id}
                    className={[
                      "relative border-b border-ds-hairline transition-colors hover:bg-ds-canvas-parchment",
                      mail.read ? "opacity-75" : "",
                    ].join(" ")}
                  >
                    <td className="w-[1%] py-3 ps-6 pe-2.5">
                      <div className="flex items-center gap-6">
                        <Checkbox
                          aria-label={`Select mail from ${mail.sender}`}
                          checked={selected.has(mail.id)}
                          onChange={() => toggleSelected(mail.id)}
                          className="relative z-10"
                        />
                        <button
                          type="button"
                          aria-label={mail.starred ? "Remove star" : "Add star"}
                          aria-pressed={mail.starred}
                          onClick={() => patchMail(mail.id, { starred: !mail.starred })}
                          className={[
                            "relative z-10 flex cursor-pointer text-ds-body-strong",
                            mail.starred ? "text-ds-warning" : "text-ds-ink-muted-48",
                          ].join(" ")}
                        >
                          <Icon name={mail.starred ? "tabler:star-filled" : "tabler:star"} className="size-4.5" />
                        </button>
                      </div>
                    </td>
                    <td className="px-2.5 py-3">
                      <div className="flex items-center gap-2.5">
                        <UserAvatar name={mail.sender} size="xs" />
                        <h5 className="font-medium text-ds-ink">{mail.sender}</h5>
                      </div>
                    </td>
                    <td className="px-2.5 py-3">
                      <a
                        href="#apps-email-details"
                        onClick={() => patchMail(mail.id, { read: true })}
                        className="font-medium text-ds-ink after:absolute after:inset-0 hover:text-ds-primary"
                      >
                        {mail.subject}
                      </a>
                      {" "}
                      <span className="hidden lg:inline-block">—</span>{" "}
                      <span className="hidden text-ds-ink-muted-48 lg:inline-block">{mail.preview}</span>
                    </td>
                    <td className="px-2.5 py-3">
                      <div className={["flex items-center gap-1.25", mail.attachments === 0 ? "opacity-25" : ""].join(" ")}>
                        <Icon name="tabler:paperclip" />
                        <span className="font-semibold">{mail.attachments}</span>
                      </div>
                    </td>
                    <td className="py-3 ps-2.5 pe-4.5">
                      <p className="pe-3 text-end text-ds-fine-print text-ds-ink-muted-48">{mail.receivedAt}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {visible.length === 0 ? <p className="p-8 text-center text-ds-ink-muted-48">No mails found</p> : null}
          </div>
        </Card>
      )}
    </MailLayout>
  );
}
