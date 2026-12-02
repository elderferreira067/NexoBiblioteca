export default function Footer() {
  return (
    <footer className="flex flex-col gap-2 border-t border-zinc-200 pt-6 text-sm text-zinc-500 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Nexo Biblioteca</p>

      <p>Conectando pessoas ao conhecimento.</p>
    </footer>
  )
}