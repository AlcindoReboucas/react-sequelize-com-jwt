import Link from 'next/link'
import type { Filme } from '@/types'
import Capa from './Capa'
import ControleAssistido from './ControleAssistido'

export default function CartaoFilme({ filme, logado }: { filme: Filme; logado: boolean }) {
  return (
    <div>
      <Link href={`/filmes/${filme.id}`} className="cartao">
        <Capa filme={filme} />
        <strong>{filme.titulo}</strong>
        <small><span className="estrela">★</span> {filme.nota} &nbsp;|&nbsp; {filme.ano}</small>
      </Link>
      {logado && <ControleAssistido filme={filme} />}
    </div>
  ) 
}
