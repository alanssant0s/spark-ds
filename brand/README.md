# Spark DS

Marca do design system **Spark**: um raio em degradê âmbar `#f9bf59` → rosa `#f7577e` sobre o tile `#1e1f27` (a cor do sidebar do tema). Wordmark em Nunito, a fonte do tema.

| Arquivo | Uso |
| --- | --- |
| `spark-mark.svg` | Ícone com tile escuro (serve em fundo claro e escuro) |
| `spark-mark-mono.svg` | Raio em `currentColor`, sem tile |
| `favicon.svg` | App icon / favicon |
| `spark-logo.svg` | Mark + wordmark para fundo escuro (tile translúcido, texto claro) |
| `spark-logo-light.svg` | Mark + wordmark para fundo claro (tile escuro, texto escuro) |

No React: `SparkMark` e `SparkLogo` (os nomes `LumenMark` / `LumenLogo` continuam exportados).

## Light, dark e semi-dark

No React a marca se adapta sozinha à superfície onde está, via `--ds-logo-tile` (`src/styles/globals.css`):

- Superfície clara (light de qualquer marca com sidebar clara): tile sólido `#1e1f27`.
- Superfície escura (tema `dark`, chrome do `semi-dark`, sidebar sempre escura do Spark): tile `rgb(255 255 255 / 0.12)`.

O wordmark acompanha `--color-ds-ink` e `--color-ds-ink-muted-80`, que já mudam por tema e por marca.

Os arquivos `lumen-*` são a marca anterior.
