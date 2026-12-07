import Link from 'next/link'
import { sair } from '@/actions'
import { usuarioLogado } from '@/lib/sessao'
import LinkMenu from './LinkMenu'

export default async function Topo() {
  const usuario = await usuarioLogado()

  return (
    <header className="topo">
      <Link href="/" className="logo">🎬 Filmes Nacionais</Link>
      <nav className="pilula">
        <LinkMenu href="/">📚 Biblioteca</LinkMenu>
        {usuario ? (
          <>
            <LinkMenu href="/assistidos">✅ Assistidos</LinkMenu>
            <LinkMenu href="/cadastrar">➕ Cadastrar filme</LinkMenu>
          </>
        ) : (
          <>
            <LinkMenu href="/login">🔑 Entrar</LinkMenu>
            <LinkMenu href="/cadastro">👤 Criar conta</LinkMenu>
          </>
        )}
      </nav>
      {usuario && (
        <form action={sair} className="usuario">
          <span>Olá, <strong>{usuario.nome}</strong></span>
          <button type="submit" className="botao-claro">Sair</button>
        </form>
      )}
    </header>
  )
}
