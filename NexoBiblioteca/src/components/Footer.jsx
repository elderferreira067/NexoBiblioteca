export default function Footer() {
  return (
    <footer className="border-t px-6 py-8 text-center text-sm text-zinc-500">
      <h2 className="mb-3 text-lg font-bold text-zinc-800 dark:text-white">
        Nexo Biblioteca
      </h2>

      <p>
        Horário de funcionamento: segunda a sexta, das 8h às 18h.
      </p>

      <div className="my-4 flex justify-center gap-6">
        <a href="#" className="hover:text-orange-500">
          Início
        </a>

        <a href="#catalogo" className="hover:text-orange-500">
          Catálogo
        </a>
      </div>

      <p>
        Projeto desenvolvido para fins educacionais.
      </p>
    </footer>
  )
}

// rodapé da aplicação