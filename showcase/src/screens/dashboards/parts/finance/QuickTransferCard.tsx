import { useState } from "react";
import { Avatar, Button, Card, Select, TextField, Tooltip } from "@ds";
import { cn } from "@ds/lib/cn";
import { CURRENCY_OPTIONS, RECIPIENTS, SEND_FROM_OPTIONS, TRANSFER_MENU } from "@/data/dashboards/finance";
import { CardMenu } from "../CardMenu";
import { InfoHint } from "../InfoHint";

/** "Quick Transfer": escolhe contato, origem, moeda e valor. */
export function QuickTransferCard() {
  const [recipient, setRecipient] = useState(RECIPIENTS[0]);
  const [sendFrom, setSendFrom] = useState(SEND_FROM_OPTIONS[0].value);
  const [currency, setCurrency] = useState(CURRENCY_OPTIONS[0].value);
  const [amount, setAmount] = useState("");

  return (
    <Card
      title={
        <span className="inline-flex items-center gap-2">
          Quick Transfer <InfoHint text="Quickly send money to your saved contacts." />
        </span>
      }
      actions={<CardMenu items={TRANSFER_MENU} />}
    >
      <div role="radiogroup" aria-label="Recipient" className="mb-5 flex justify-center gap-2.5">
        {RECIPIENTS.map((name) => (
          <Tooltip key={name} content={name}>
            <button
              type="button"
              role="radio"
              aria-checked={name === recipient}
              aria-label={name}
              onClick={() => setRecipient(name)}
              className={cn(
                "cursor-pointer appearance-none rounded-full border-2 bg-transparent p-0.5",
                name === recipient ? "border-ds-primary" : "border-transparent",
              )}
            >
              <Avatar name={name} />
            </button>
          </Tooltip>
        ))}
      </div>
      <div className="space-y-3">
        <Select label="Send From" options={SEND_FROM_OPTIONS} value={sendFrom} onValueChange={setSendFrom} />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Select label="Currency" options={CURRENCY_OPTIONS} value={currency} onValueChange={setCurrency} />
          <TextField
            label="Amount"
            type="number"
            inputMode="decimal"
            min={0}
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-2.5">
        <Button className="w-full">Send Money</Button>
        <Button variant="pearl" className="w-full text-ds-secondary">
          Save as Draft
        </Button>
      </div>
    </Card>
  );
}
