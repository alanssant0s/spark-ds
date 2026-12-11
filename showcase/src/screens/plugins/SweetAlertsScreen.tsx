import { useState } from "react";
import { Card } from "@ds";
import {
  CANCELLED_RESULT,
  DELETED_FILE_RESULT,
  DELETED_ITEM_RESULT,
  MESSAGE_ALERTS,
  POSITION_ALERTS,
  SWEET_ALERT_ROWS,
  type MessageSpec,
  type SweetAlertId,
} from "@/data/plugins/sweetAlerts";
import {
  AjaxDialog,
  AutoCloseDialog,
  ConfirmFlowDialog,
  CustomBackgroundDialog,
  HtmlDialog,
  ImageHeaderDialog,
  LongContentDialog,
  MessageDialog,
  PositionToast,
} from "./parts/SweetAlertDialogs";
import { ToneButton } from "./parts/ToneButton";

type PositionId = keyof typeof POSITION_ALERTS;

const isPosition = (id: SweetAlertId): id is PositionId => id in POSITION_ALERTS;

export default function SweetAlertsScreen() {
  const [active, setActive] = useState<SweetAlertId | null>(null);
  const [result, setResult] = useState<MessageSpec | null>(null);
  const [position, setPosition] = useState<PositionId | null>(null);

  const close = () => setActive(null);
  const open = (id: SweetAlertId) => {
    if (isPosition(id)) setPosition(id);
    else setActive(id);
  };
  const finish = (next: MessageSpec) => {
    setActive(null);
    setResult(next);
  };

  const message = active ? (MESSAGE_ALERTS[active] ?? null) : null;

  return (
    <Card title="Examples">
      <div className="overflow-x-auto">
        <table className="w-full text-start">
          <tbody className="divide-y divide-ds-hairline">
            {SWEET_ALERT_ROWS.map((row) => (
              <tr key={row.id}>
                <td className="py-3 ps-4.5 pe-2.5 align-middle">
                  <h5 className="mb-1.25">{row.title}</h5>
                  <p className="text-ds-ink-muted-48">{row.description}</p>
                </td>
                <td className="py-3 ps-2.5 pe-4.5 align-middle">
                  <div className="flex flex-wrap gap-3">
                    {row.triggers.map((trigger) => (
                      <ToneButton key={trigger.alertId} tone={trigger.tone} size="sm" onClick={() => open(trigger.alertId)}>
                        {trigger.label}
                      </ToneButton>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MessageDialog spec={message} onClose={close} />
      <MessageDialog spec={result} onClose={() => setResult(null)} />
      <HtmlDialog open={active === "html"} onClose={close} />
      <LongContentDialog open={active === "long-content"} onClose={close} />
      <ConfirmFlowDialog
        open={active === "confirm-button"}
        title="Confirm Deletion"
        description="Are you sure you want to delete this item?"
        confirmLabel="Yes, delete it!"
        cancelLabel="Cancel"
        onConfirm={() => finish(DELETED_ITEM_RESULT)}
        onCancel={close}
      />
      <ConfirmFlowDialog
        open={active === "with-cancel"}
        title="Delete File?"
        description="This action cannot be undone!"
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={() => finish(DELETED_FILE_RESULT)}
        onCancel={() => finish(CANCELLED_RESULT)}
      />
      <ImageHeaderDialog open={active === "image"} onClose={close} />
      <AutoCloseDialog open={active === "auto-close"} onClose={close} />
      <CustomBackgroundDialog open={active === "custom-padding"} onClose={close} />
      <AjaxDialog
        open={active === "ajax"}
        onClose={close}
        onSubmitted={(email) =>
          finish({
            title: "Submitted!",
            text: `We will reach out to ${email}.`,
            icon: "success",
            confirmLabel: "OK",
            confirmTone: "primary",
          })
        }
      />
      <PositionToast position={position} onClose={() => setPosition(null)} />
    </Card>
  );
}
