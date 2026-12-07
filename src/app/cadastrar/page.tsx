import { redirect } from 'next/navigation'
import { criarFilme } from '@/actions'
import FormFilme from '@/components/FormFilme'
import { usuarioLogado } from '@/lib/sessao'

interface Props {
  searchParams: Promise<{ erro?: string }>
}

export default async function CadastroFilme({ searchParams }: Props) {
  if (!(await usuarioLogado())) redirect('/login?erro=Faça login para cadastrar filmes')
  const { erro } = await searchParams

  return (
    <>
      <h1 className="titulo-secao">Cadastrar filme</h1>
      {erro && <p className="aviso erro">{erro}</p>}
      <FormFilme textoBotao="Cadastrar" action={criarFilme} />
    </>
  )
}
