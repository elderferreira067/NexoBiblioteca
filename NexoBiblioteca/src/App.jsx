// importa o useState pra controlar informações que mudam na tela
import { useState } from 'react'

// importa os dados dos livros e os generos disponiveis
import { books, genres } from './data/books'

// importa a função responsavel por avisar o painel de atividades
import { emit } from './lib/eventBus'

import Header from './components/Header'
import FilterBar from './components/filterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ReservationForm from './components/ReservationForm'
import ActivityPanel from './components/ActivityPanel'
import Footer from './components/Footer'

import { Input } from './components/ui/input'

// componente principal da aplicação
function App() {

  // estados que armazenam as informações da aplicação
  const [activeGenre, setActiveGenre] = useState('Todos')
  const [search, setSearch] = useState('')
  const [loans, setLoans] = useState([])
  const [isDark, setIsDark] = useState(false)

  //procura um livro em destaque ou utiliza o primeiro livro da lista
  const featuredBook = books.find((book) => book.featured) || books[0]

  //filtra os livros pelo genero e pelo texto pesquisado
  const filteredBooks = books.filter((book) => {
    const searchText = search.toLowerCase().trim()

    const matchesGenre =
      activeGenre === 'Todos' || book.genre === activeGenre

    const matchesSearch =
      book.title.toLowerCase().includes(searchText) ||
      book.author.toLowerCase().includes(searchText)

    return matchesGenre && matchesSearch
  })

  // registra uma atividade e envia para os componentes inscritos
  function registerActivity(message) {
    emit({
      id: Date.now(),
      message: message,
      time: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    })
  }

  // realiza o emprestimo de um livro
  function handleBorrow(book) {
    const alreadyBorrowed = loans.some(
      (loan) => loan.id === book.id
    )

    // impede emprestimos de livros indisponiveis ou ja emprestados
    if (!book.available || alreadyBorrowed) {
      return
    }

    setLoans((currentLoans) => [...currentLoans, book])

    registerActivity('Empréstimo realizado: ' + book.title)
  }

    // realiza a devolução de um livro
  function handleReturn(bookId) {
    const returnedBook = loans.find(
      (book) => book.id === bookId
    )

    if (!returnedBook) {
      return
    }

    setLoans((currentLoans) =>
      currentLoans.filter((book) => book.id !== bookId)
    )

    registerActivity('Livro devolvido: ' + returnedBook.title)
  }

  // registra uma solicitação de reserva pelo email
  function handleReserve(email) {
    registerActivity('Reserva solicitada por ' + email)
  }

  // alterna entre claro e escuro
  function handleToggleTheme() {
    setIsDark((currentTheme) => !currentTheme)
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <main className="
        min-h-screen
        bg-zinc-50
        px-4 py-6
        text-zinc-900
        transition-colors
        dark:bg-zinc-950
        dark:text-white
        sm:px-8
        lg:px-12
      ">
        <div className="mx-auto max-w-7xl space-y-10">

          <Header
            loanCount={loans.length}
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
          />

          <section className="
            grid gap-6
            overflow-hidden
            rounded-3xl
            bg-zinc-900
            p-6
            text-white
            sm:p-10
            md:grid-cols-2
            md:items-center
          ">
            <div className="space-y-5">
              <p className="text-sm font-bold uppercase tracking-widest text-orange-400">
                Biblioteca digital
              </p>

              <h2 className="text-3xl font-black sm:text-5xl">
                Descubra sua próxima leitura.
              </h2>

              <p className="max-w-lg text-zinc-300">
                Explore nosso catálogo, encontre novos conhecimentos
                e conecte-se com histórias incríveis.
              </p>

              <a
                href="#catalogo"
                className="inline-block rounded-xl bg-orange-500 px-6 py-3 font-bold text-white hover:bg-orange-600"
              >
                Explorar catálogo
              </a>
            </div>

            <div className="rounded-2xl bg-white/10 p-6">
              <p className="mb-3 text-sm font-semibold text-orange-400">
                DESTAQUE DA SEMANA
              </p>

              <h3 className="text-2xl font-black">
                {featuredBook.title}
              </h3>

              <p className="mt-2 text-zinc-300">
                {featuredBook.author}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {featuredBook.description || 'Conheça esta obra disponível em nosso catálogo.'}
              </p>

              <span className="mt-5 inline-block rounded-full bg-orange-500/20 px-4 py-2 text-sm font-semibold text-orange-300">
                {featuredBook.genre}
              </span>
            </div>
          </section>

          <section id="catalogo" className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                Encontre sua leitura
              </p>

              <h2 className="mt-1 text-2xl font-black">
                Pesquisar livros
              </h2>
            </div>

            <Input
              type="search"
              placeholder="Digite o título ou autor..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Pesquisar por título ou autor"
            />
          </section>

          <FilterBar
            genres={genres}
            activeGenre={activeGenre}
            onGenreChange={setActiveGenre}
          />

          <BookGrid
            books={filteredBooks}
            loans={loans}
            onBorrow={handleBorrow}
          />

          <LoanPanel
            loans={loans}
            onReturn={handleReturn}
          />

          <div className="grid gap-8 md:grid-cols-2">
            <ReservationForm onReserve={handleReserve} />
            <ActivityPanel />
          </div>

          <Footer />

        </div>
      </main>
    </div>
  )
}

export default App