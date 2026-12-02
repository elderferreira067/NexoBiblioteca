Nexo Biblioteca 📚

Sobre o projeto

O Nexo Biblioteca é uma aplicação web desenvolvida com React, Vite e Tailwind CSS, com o objetivo de simular o funcionamento de uma biblioteca digital.

O sistema permite visualizar livros, pesquisar por título ou autor, filtrar por gênero, realizar empréstimos de livros disponíveis, devolver livros e demonstrar o funcionamento de reservas por e-mail.

Funcionalidades

* Exibição de livros em cards.
* Pesquisa por título e autor.
* Filtro de livros por gênero.
* Empréstimo de livros disponíveis.
* Devolução de livros emprestados.
* Contador de empréstimos no cabeçalho.
* Formulário de reserva com validação de e-mail.
* Verificação assíncrona da disponibilidade dos livros.
* Painel de atividades recentes.
* Alternância entre tema claro e escuro.
* Interface responsiva para diferentes tamanhos de tela.

Tecnologias utilizadas

* React
* JavaScript
* Vite
* Tailwind CSS
* shadcn/ui
* Lucide React

Como executar o projeto

1. Clonar o repositório

git clone https://github.com/elderferreira067/NexoBiblioteca.git

2. Entrar na pasta do projeto

cd NexoBiblioteca

Caso os arquivos do projeto estejam dentro de outra pasta NexoBiblioteca, entre nela também:

cd NexoBiblioteca

3. Instalar as dependências

npm install

4. Executar o projeto

npm run dev

Depois, acesse o endereço local exibido no terminal pelo Vite.

5. Gerar a versão de produção

npm run build

Os arquivos de produção serão gerados na pasta dist.

Decisões técnicas

O projeto foi organizado em componentes reutilizáveis, separados por responsabilidade, facilitando a manutenção e a organização do código.

Os dados dos livros foram separados em um módulo próprio (src/data/books.js), enquanto o sistema de eventos foi implementado em src/lib/eventBus.js.

O gerenciamento de estados foi realizado com Hooks do React, principalmente useState, useEffect e useMemo.

Event Loop e verificação de disponibilidade

A verificação de disponibilidade dos livros utiliza Promises e setTimeout para simular uma operação assíncrona.

O JavaScript executa as tarefas síncronas inicialmente na Call Stack. Quando uma Promise é resolvida, sua continuação é encaminhada para a fila de microtasks. Já o setTimeout agenda uma tarefa na fila de macrotasks.

O Event Loop coordena essas filas e permite que as operações assíncronas sejam executadas sem bloquear o restante da aplicação.

Padrão Observer

O projeto utiliza um sistema de eventos para comunicar diferentes componentes.

Quando uma ação acontece, como um empréstimo ou uma devolução, o eventBus publica um evento. O painel de atividades recebe essa informação por meio de uma inscrição e atualiza sua exibição.

Esse padrão permite que os componentes se comuniquem sem depender diretamente uns dos outros.

Capturas de tela

As imagens abaixo podem ser adicionadas para demonstrar as principais telas do sistema:

* Tela inicial em desktop.
* Tela inicial em dispositivo móvel.
* Interface no tema escuro.
* Filtros e funcionalidades de empréstimo.

Histórico de desenvolvimento

O desenvolvimento foi realizado em etapas, com commits registrados no GitHub para acompanhar as alterações e a evolução do projeto.

Autor

Projeto desenvolvido como atividade acadêmica.