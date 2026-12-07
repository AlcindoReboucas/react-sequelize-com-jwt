import Link from 'next/link'
import { redirect } from 'next/navigation'
import { cadastrar } from '@/actions'
import { usuarioLogado } from '@/lib/sessao'

interface Props {
  searchParams: Promise<{ erro?: string }>
}

export default async function Cadastro({ searchParams }: Props) {
  const { erro } = await searchParams
  if (await usuarioLogado()) redirect('/')
  return (
    <section className="caixa-auth">
      <h1 className="titulo-secao">Criar conta</h1>
      {erro && <p className="aviso erro">{erro}</p>}
      <form action={cadastrar} className="formulario formulario-auth">
        <label>Nome <input name="nome" required /></label>
        <label>Email <input name="email" type="email" required /></label>
        <label>Senha <input name="senha" type="password" required /></label>
        <button type="submit">Criar conta</button>
      </form>
      <p>Já tem conta? <Link href="/login">Entre</Link></p>
    </section>
  )
}
