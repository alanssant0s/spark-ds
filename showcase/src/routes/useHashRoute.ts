import { useCallback, useEffect, useState } from "react";
import { DEFAULT_SLUG, HOME_SLUG, isKnownSlug } from "./registry";

function slugFromHash(): string {
  const value = window.location.hash.replace(/^#\/?/, "");
  if (!value) return HOME_SLUG;
  return isKnownSlug(value) ? value : DEFAULT_SLUG;
}

/** Rota atual no hash (`#apps-hrm-attendance`). Hash vazio abre a landing; hash inválido cai em `index`. */
export function useHashRoute(): { slug: string; navigate: (slug: string) => void } {
  const [slug, setSlug] = useState(slugFromHash);

  useEffect(() => {
    const onHashChange = () => setSlug(slugFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((next: string) => {
    window.location.hash = next;
  }, []);

  return { slug, navigate };
}
