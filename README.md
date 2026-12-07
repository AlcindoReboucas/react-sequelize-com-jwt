# Filmes — Next.js + Sequelize + SQLite + JWT

## Requisitos

- **Node.js 20.17 ou mais novo** (confira com `node -v`). O driver `sqlite3` não funciona em versões antigas.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

Não precisa instalar o SQLite separadamente. O pacote `sqlite3` já traz o banco, e o arquivo `database.sqlite` é criado sozinho na primeira execução, com 10 filmes de exemplo.

### Levando o projeto para outra máquina

1. Copie a pasta **sem** a pasta `node_modules`. Ela tem arquivos compilados para o sistema de origem e não funciona em outro computador.
2. Na máquina nova, rode `npm install` e depois `npm run dev`.

### Se o SQLite der erro

- Rode `npm rebuild sqlite3`.
- Se o npm não conseguir baixar o driver pronto, ele tenta compilar. Para isso, a máquina precisa de:
  - **Mac:** `xcode-select --install`
  - **Linux:** `sudo apt install build-essential python3`
  - **Windows:** "Visual Studio Build Tools" com "Desenvolvimento para desktop com C++"
- Se o banco estiver estragado, apague o `database.sqlite`. Ele é recriado na próxima execução.

## Estrutura

O app foi migrado de React (Vite) + Express para **Next.js** (App Router), no mesmo formato do projeto `next-jwt`.
Não existe mais API separada: as páginas buscam os dados direto no servidor e os formulários chamam **Server Actions**.

- `src/db/` — conexão com o SQLite (`database.ts`), os models `Filme`, `Comentario` e `Usuario` e o `migrar.ts`
  (cria as tabelas, acrescenta colunas novas e os filmes de exemplo). O `src/instrumentation.ts` chama o `migrar()` quando o servidor sobe.
- `src/actions.ts` — as Server Actions: cadastro, login e logout (JWT), filmes (criar, editar, excluir, marcar assistido) e comentários (criar, editar, excluir).
- `src/lib/jwt.ts` e `src/lib/sessao.ts` — gera/confere o token e lê o usuário logado do cookie `token` (httpOnly).
- `src/app/` — as páginas:
  - `/` Biblioteca (pública), `/filmes/[id]` filme com comentários (pública)
  - `/assistidos`, `/cadastrar` e `/filmes/[id]/editar` (só com login)
  - `/login` e `/cadastro` (entrar e criar conta)
- `src/components/` — Topo, cartão do filme, capa, formulário de filme, controle de assistido e comentários.
- `public/media/` — as capas dos filmes, que funcionam sem internet. Os pôsteres foram tirados da Wikipedia e servem só para uso didático.

### Logado x não logado

| | Sem login | Logado |
|---|---|---|
| Menu | Biblioteca, Entrar, Criar conta | Biblioteca, Assistidos, Cadastrar filme, "Olá, nome" e Sair |
| Biblioteca e filme | só vê | marca como assistido, edita o filme |
| Comentários | só lê ("Entre para comentar") | comenta com o próprio nome; edita (só o texto) e exclui os **seus** comentários |
| `/assistidos`, `/cadastrar`, `/filmes/[id]/editar` | vai para o login | abre |

Para recomeçar do zero, apague o `database.sqlite`. Os 10 filmes de exemplo são criados de novo.

> Se você criar um campo novo no model, também precisa apagar o `database.sqlite`: o `sync()` cria tabelas, mas não altera uma tabela que já existe. Em projetos reais, isso é feito com *migrations*.
# provanextjwt
