import { Button } from './ui/button'

export default function Header({ loanCount, isDark, onToggleTheme }) {
  return (
    <header className="flex flex-col gap-5 border-b border-zinc-200 pb-6 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-2xl font-black text-white">
          N
        </div>

        <div>
          <h1 className="text-2xl font-black tracking-tight">
            Nexo <span className="text-orange-500">Biblioteca</span>
          </h1>

          <p className="hidden text-sm text-zinc-500 sm:block">
            Conhecimento que conecta você ao mundo.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700 dark:bg-orange-950 dark:text-orange-300">
          Empréstimos ({loanCount})
        </span>

        <Button variant="outline" onClick={onToggleTheme}>
          {isDark ? 'Tema claro' : 'Tema escuro'}
        </Button>
      </div>
    </header>
  )
}