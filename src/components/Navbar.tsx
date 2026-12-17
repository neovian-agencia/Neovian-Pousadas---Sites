export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-zinc-200/80">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="#topo"
          aria-label="Neovian — Início"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111110]"
        >
          <span className="block h-[38px] w-[142px] overflow-hidden">
            <img
              src="/assets/aistudio/Logo_Neovian_em_Preto_Matte_491e91c9.png"
              alt="Neovian"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center mix-blend-multiply scale-[1.08]"
            />
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#simulador"
            className="nav-underline hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Simulador
          </a>
          <a
            href="#modelos"
            className="nav-underline hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Modelos
          </a>
          <a
            href="#solucoes"
            className="nav-underline hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Soluções
          </a>
          <a
            href="#resultados"
            className="nav-underline hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Resultados
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#diagnostico"
            className="inline-flex items-center justify-center rounded-md bg-[#FACC15] px-4 py-2.5 text-sm font-semibold text-[#111110] transition-colors duration-150 hover:bg-[#EAB308] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
          >
            Diagnóstico Rápido
          </a>
        </div>
      </div>
    </header>
  );
}
