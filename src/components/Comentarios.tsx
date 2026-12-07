import Link from 'next/link'
import { criarComentario, editarComentario, excluirComentario } from '@/actions'
import type { DadosDoToken } from '@/lib/jwt'
import type { Comentario } from '@/types'

interface Props {
  filmeId: number
  comentarios: Comentario[]
  usuario: DadosDoToken | null 
  editar?: string 
}

export default function Comentarios({ filmeId, comentarios, usuario, editar }: Props) {
  return (
    <section className="comentarios">
      <h2 className="titulo-secao">💬 Comentários</h2>

      {usuario ? (
        <form className="form-comentario" action={criarComentario}>
          <input type="hidden" name="filmeId" value={filmeId} />
          {}
          <input value={usuario.nome} readOnly aria-label="Seu nome" />
          <input name="texto" placeholder="Escreva um comentário..." required />
          <button type="submit">Comentar</button>
        </form>
      ) : (
        <p className="aviso-login">
          <Link href="/login">Entre</Link> ou <Link href="/cadastro">crie uma conta</Link> para comentar.
        </p>
      )}

      {comentarios.length === 0 && <p>Seja o primeiro a comentar!</p>}

      {comentarios.map((c) => {
        const meu = usuario !== null && c.usuarioId === usuario.id
        return (
          <div key={c.id} className="comentario">
            <span className="avatar">{c.nome[0].toUpperCase()}</span>
            <div>
              <strong>{c.nome}</strong>{' '}
              <small>{new Date(c.createdAt).toLocaleDateString('pt-BR')}</small>

              {meu && editar === String(c.id) ? (
                
                <form className="form-edicao" action={editarComentario}>
                  <input type="hidden" name="id" value={c.id} />
                  <input type="hidden" name="filmeId" value={filmeId} />
          

                  <input name="texto" defaultValue={c.texto} required autoFocus />
                  <button type="submit">Salvar</button>
             
                  <Link href={`/filmes/${filmeId}`} className="botao-claro">Cancelar</Link>
                </form>
              ) : (
                <p>{c.texto}</p>
              )}

              {}
              {meu && editar !== String(c.id) && (
                <div className="acoes-comentario">
                  <Link href={`/filmes/${filmeId}?editar=${c.id}`} className="botao-claro">Editar</Link>
                  <form action={excluirComentario}>
                    <input type="hidden" name="id" value={c.id} />
                    <input type="hidden" name="filmeId" value={filmeId} />
                    <button type="submit" className="botao-claro">Remover</button>
                  </form>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </section>
  )
}
