import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { CoverBanner } from "./parts/profile/CoverBanner";
import { PersonalSettingsForm } from "./parts/profile/PersonalSettingsForm";
import { ToneButton } from "./parts/ToneButton";

/** A grade de endereço desta página usa colunas diferentes da aba Settings do perfil. */
const ADDRESS_SPANS: Readonly<Record<string, number>> = { zipcode: 4, country: 6 };

/** Account Settings: capa editável e o formulário completo de perfil num cartão sobreposto. */
export default function AccountSettingsScreen() {
  return (
    <>
      <CoverBanner
        quote="Designing the future, one template at a time"
        action={
          <div className="flex flex-col items-center gap-3">
            <button
              type="button"
              aria-label="Edit quote"
              className="inline-flex cursor-pointer items-center border-0 bg-transparent p-1 text-ds-primary"
            >
              <Icon name="tabler:edit" className="size-5" />
            </button>
            <ToneButton tone="danger">Change Background</ToneButton>
          </div>
        }
      />
      <Card className="-mt-12 mx-auto max-w-6xl" bodyClassName="p-7.5">
        <PersonalSettingsForm spanOverrides={ADDRESS_SPANS} rowGap="wide" />
      </Card>
    </>
  );
}
