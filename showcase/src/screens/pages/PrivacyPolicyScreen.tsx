import { PRIVACY_POLICY } from "@/data/pages/legal";
import { LegalDocument } from "./parts/LegalDocument";

export default function PrivacyPolicyScreen() {
  return <LegalDocument document={PRIVACY_POLICY} />;
}
