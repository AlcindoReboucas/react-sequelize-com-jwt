import Link from 'next/link'
import { redirect } from 'next/navigation'
import { entrar } from '@/actions'
import { usuarioLogado } from '@/lib/sessao'

interface Props {
  searchParams: Promise<{ erro?: string; ok?: string }>
}

export default async function Login({ searchParams }: Props) {
  const { erro, ok } = await searchParams
  if (await usuarioLogado()) redirect('/') // quem já está logado não precisa desta página

  return (
    <section className="caixa-auth">
      <h1 className="titulo-secao">Entrar</h1>
      {erro && <p className="aviso erro">{erro}</p>}
      {ok && <p className="aviso ok">{ok}</p>}
      <form action={entrar} className="formulario formulario-auth">
        <label>Email <input name="email" type="email" required /></label>
        <label>Senha <input name="senha" type="password" required /></label>
        <button type="submit">Entrar</button>
      </form>
      <p>Ainda não tem conta? <Link href="/cadastro">Crie uma</Link></p>
    </section>
  )
}
