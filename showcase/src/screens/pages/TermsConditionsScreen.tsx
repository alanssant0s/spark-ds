import { TERMS_CONDITIONS } from "@/data/pages/legal";
import { LegalDocument } from "./parts/LegalDocument";

export default function TermsConditionsScreen() {
  return <LegalDocument document={TERMS_CONDITIONS} />;
}
