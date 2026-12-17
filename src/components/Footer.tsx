export function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200 py-10">
      <div className="mx-auto max-w-[1200px] px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="block h-[34px] w-[126px] overflow-hidden">
            <img
              src="/assets/aistudio/Logo_Neovian_em_Preto_Matte_491e91c9.png"
              alt="Neovian"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center mix-blend-multiply scale-[1.08]"
            />
          </span>
          <p className="text-xs text-zinc-500">
            Conversão direta, ocupação e autonomia financeira para pousadas independentes.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
          <a href="#simulador" className="hover:text-[#111110] transition-colors">
            Simulador OTA
          </a>
          <a href="#modelos" className="hover:text-[#111110] transition-colors">
            Vitrine 3D
          </a>
          <a href="#solucoes" className="hover:text-[#111110] transition-colors">
            Site &amp; Automação
          </a>
          <a href="#resultados" className="hover:text-[#111110] transition-colors">
            Resultados
          </a>
          <a href="mailto:neovianagencia@gmail.com" className="hover:text-[#111110] transition-colors">
            neovianagencia@gmail.com
          </a>
        </nav>
      </div>

      <div className="mx-auto max-w-[1200px] px-6 mt-8 pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-zinc-400">
        <span>© {new Date().getFullYear()} Neovian. Todos os direitos reservados.</span>
        <span>Arquitetura de reservas diretas sem comissão por diária.</span>
      </div>
    </footer>
  );
}
