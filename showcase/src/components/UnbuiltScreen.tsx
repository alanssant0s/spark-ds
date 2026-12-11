import { Alert } from "@ds";

/** Marcador de rota ainda sem tela. */
export function UnbuiltScreen({ slug }: { slug: string }) {
  return (
    <Alert tone="info" title="Tela ainda não construída">
      A rota {slug} existe na sidebar, mas a tela ainda não foi montada.
    </Alert>
  );
}
