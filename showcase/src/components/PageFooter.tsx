/**
 * Rodapé do shell (Paces): faixa branca de largura total, 14px, texto `ink`,
 * marca em semibold e a cota de armazenamento em bold.
 */
export function PageFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="grid grid-cols-1 gap-5 border-t border-ds-hairline bg-ds-canvas px-5 py-3 font-ds-text text-sm leading-normal text-ds-ink md:grid-cols-2">
      <div className="text-center md:text-start">
        {year} © Spark DS
      </div>
      <div className="hidden md:block md:text-end">
        10GB of <span className="font-bold">250GB</span> Free.
      </div>
    </footer>
  );
}
