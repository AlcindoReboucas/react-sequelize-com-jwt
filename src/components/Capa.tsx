import type { Filme } from '@/types'


export default function Capa({ filme }: { filme: Filme }) {
  if (filme.capa) return <img className="capa" src={filme.capa} alt={filme.titulo} />
  return <div className="capa sem-capa">{filme.titulo}</div>
}
