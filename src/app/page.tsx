import { listarFilmes } from '@/actions'
import CartaoFilme from '@/components/CartaoFilme'
import { usuarioLogado } from '@/lib/sessao'

export default async function ListaFilmes() {
  const usuario = await usuarioLogado()
  const filmes = await listarFilmes()

  return (
    <>
     
      <h1 className="titulo-secao">Todos os filmes</h1>
      <section className="grade">
      
        {filmes.map((filme) => (
          <CartaoFilme key={filme.id} filme={filme} logado={usuario !== null} />
        ))}
      </section>
    </>
  )
}
