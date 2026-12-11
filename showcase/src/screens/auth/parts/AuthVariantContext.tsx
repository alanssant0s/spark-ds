import { createContext, useContext } from "react";
import type { AuthVariant } from "@/data/auth/authCopy";

const AuthVariantContext = createContext<AuthVariant>("basic");

export const AuthVariantProvider = AuthVariantContext.Provider;

/** Estilo da tela atual (basic/card/split). */
export function useAuthVariant(): AuthVariant {
  return useContext(AuthVariantContext);
}

/** Card e split mostram ícone dentro dos campos; o básico não. */
export function useFieldIcons(): boolean {
  return useAuthVariant() !== "basic";
}
