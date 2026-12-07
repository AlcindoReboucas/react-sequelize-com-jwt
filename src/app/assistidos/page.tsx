import { redirect } from 'next/navigation'
import { listarFilmes } from '@/actions'
import CartaoFilme from '@/components/CartaoFilme'
import { usuarioLogado } from '@/lib/sessao'


export default async function ListaAssistidos() {
  const usuario = await usuarioLogado()
  if (!usuario) redirect('/login?erro=Faça login para ver os filmes assistidos')

  const assistidos = (await listarFilmes()).filter((filme) => filme.assistido)

  return (

       <>
      <h1 className="titulo-secao">Filmes assistidos</h1>
     
      {assistidos.length === 0 && <p>Nenhum filme assistido ainda. Marque um filme na biblioteca.</p>}
      <section className="grade">
        {assistidos.map((filme) => (
       
       <CartaoFilme key={filme.id} filme={filme} logado />
        ))}
      </section>
    </>
  )
}


