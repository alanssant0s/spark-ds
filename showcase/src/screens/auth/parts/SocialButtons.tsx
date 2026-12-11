import type { ReactElement } from "react";
import { cn } from "@ds";
import { useAuthVariant } from "./AuthVariantContext";

/** Marca multicolorida do Google: as cores fazem parte do logotipo oficial, não são tokens do tema. */
function GoogleMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 256 262" aria-hidden>
      <path fill="#4285f4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027" />
      <path fill="#34a853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1" />
      <path fill="#fbbc05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z" />
      <path fill="#eb4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251" />
    </svg>
  );
}

function GithubMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 64 64" aria-hidden>
      <path
        fill="currentColor"
        d="M32 0C14 0 0 14 0 32c0 21 19 30 22 30c2 0 2-1 2-2v-5c-7 2-10-2-11-5c0 0 0-1-2-3c-1-1-5-3-1-3c3 0 5 4 5 4c3 4 7 3 9 2c0-2 2-4 2-4c-8-1-14-4-14-15q0-6 3-9s-2-4 0-9c0 0 5 0 9 4c3-2 13-2 16 0c4-4 9-4 9-4c2 7 0 9 0 9q3 3 3 9c0 11-7 14-14 15c1 1 2 3 2 6v8c0 1 0 2 2 2c3 0 22-9 22-30C64 14 50 0 32 0"
      />
    </svg>
  );
}

type Provider = { id: string; name: string; Mark: () => ReactElement };

const PROVIDERS: readonly Provider[] = [
  { id: "google", name: "Google", Mark: GoogleMark },
  { id: "github", name: "Github", Mark: GithubMark },
];

/** No estilo split os botões sociais são medium e usam o cinza escuro dos títulos. */
const SPLIT_BUTTON_CLASS = "font-medium text-ds-surface-tile-3";

const BUTTON_CLASS =
  "inline-flex h-9.5 w-full cursor-pointer items-center justify-center gap-2 rounded-ds-md border border-ds-hairline bg-ds-canvas px-3 font-ds-text text-ds-body text-ds-ink transition-colors hover:border-ds-ink-muted-48 hover:bg-ds-canvas-parchment focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2";

/**
 * Par de botões "Sign in with Google / Github".
 * No estilo split o texto vem antes do logotipo ("Sign in with ⟨G⟩"); nos demais, o logotipo vem antes.
 */
export function SocialButtonsRow() {
  const markAfterText = useAuthVariant() === "split";

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {PROVIDERS.map(({ id, name, Mark }) => (
        <button key={id} type="button" className={cn(BUTTON_CLASS, markAfterText && SPLIT_BUTTON_CLASS)} aria-label={`Sign in with ${name}`}>
          {markAfterText ? (
            <>
              <span aria-hidden>Sign in with</span>
              <Mark />
            </>
          ) : (
            <>
              <Mark />
              <span aria-hidden>Sign in with {name}</span>
            </>
          )}
        </button>
      ))}
    </div>
  );
}
