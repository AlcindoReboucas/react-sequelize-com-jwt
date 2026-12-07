'use client'

import { excluirFilme } from '@/actions'
import type { Filme } from '@/types'


export default function BotaoExcluirFilme({ filme }: { filme: Filme }) {
  return (
    <form
      action={excluirFilme}
      onSubmit={(e) => {
        if (!confirm(`Excluir "${filme.titulo}"? Os comentários dele também serão apagados.`)) e.preventDefault()
      }}
    >
      <input type="hidden" name="id" value={filme.id} />
      <button type="submit" className="excluir">🗑️ Excluir filme</button>
    </form>
  )
}
