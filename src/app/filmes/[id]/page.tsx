import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buscarFilme } from '@/actions'
import Capa from '@/components/Capa'
import Comentarios from '@/components/Comentarios'
import ControleAssistido from '@/components/ControleAssistido'
import { usuarioLogado } from '@/lib/sessao'

interface Props {
  params: Promise<{ id: string }>
  searchParams: Promise<{ erro?: string; ok?: string; editar?: string }>
}

export default async function DetalheFilme({ params, searchParams }: Props) {
  const { id } = await params
  const { erro, ok, editar } = await searchParams
  const usuario = await usuarioLogado()
  const filme = await buscarFilme(Number(id))
  if (!filme) notFound()

  return (
    <>
      <section className="detalhe" style={{ backgroundImage: `url("${filme.capa}")` }}>
        <Capa filme={filme} />
        <div>
          <div className="acoes">
            <Link href="/" className="voltar">← Voltar</Link>
            {usuario && <Link href={`/filmes/${filme.id}/editar`} className="voltar">✏️ Editar</Link>}
          </div>
          <h1>{filme.titulo}</h1>
          {usuario && <ControleAssistido filme={filme} />}

          <p className="info">
            <span className="estrela">★</span> {filme.nota} &nbsp;|&nbsp; {filme.ano}
          </p>
          <p>{filme.sinopse}</p>
        </div>
      </section>

      {erro && <p className="aviso erro">{erro}</p>}
      {ok && <p className="aviso ok">{ok}</p>}

      <Comentarios filmeId={filme.id} comentarios={filme.Comentarios ?? []} usuario={usuario} editar={editar} />
    </>
  )
}
