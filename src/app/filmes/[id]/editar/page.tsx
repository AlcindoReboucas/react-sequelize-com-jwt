import { notFound, redirect } from 'next/navigation'
import { buscarFilme, editarFilme } from '@/actions'
import BotaoExcluirFilme from '@/components/BotaoExcluirFilme'
import FormFilme from '@/components/FormFilme'
import { usuarioLogado } from '@/lib/sessao'

interface Props {
  params: Promise<{ id: string }>
  searchParams: Promise<{ erro?: string }>
}


export default async function EditarFilme({ params, searchParams }: Props) {
  if (!(await usuarioLogado())) redirect('/login?erro=Faça login para editar filmes')
  const { id } = await params
  const { erro } = await searchParams
  const filme = await buscarFilme(Number(id))
  if (!filme) notFound()

  return (
    <>
      <h1 className="titulo-secao">Editar filme</h1>
      {erro && <p className="aviso erro">{erro}</p>}
      <FormFilme filme={filme} textoBotao="Salvar alterações" action={editarFilme} />
      <BotaoExcluirFilme filme={filme} />
    </>
  )
}
