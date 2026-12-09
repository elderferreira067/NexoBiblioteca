export default function Header({ loanCount, isDark, onToggleTheme }) {
  return (
    <header className="flex items-center justify-between border-b px-6 py-4">
      <h1 className="text-xl font-bold">
        Nexo Biblioteca
      </h1>

      <div className="flex items-center gap-4">
        <p className="text-sm">
          Empréstimos: {loanCount}
        </p>

        <button
          onClick={onToggleTheme}
          className="rounded-lg border px-4 py-2 text-sm"
        >
          {isDark ? 'Tema claro' : 'Tema escuro'}
        </button>
      </div>
    </header>
  )
}

// cabeçalho