'use client'

import { useTransition } from 'react'
import { marcarAssistido } from '@/actions'
import type { Filme } from '@/types'

export default function ControleAssistido({ filme }: { filme: Filme }) {
  const [salvando, startTransition] = useTransition()

  function alternar(assistido: boolean) {
    startTransition(() => marcarAssistido(filme.id, assistido))
  }

  return (
    <label className={`controle-assistido${filme.assistido ? ' marcado' : ''}`}>
      <input
        type="checkbox"
        checked={filme.assistido}
        disabled={salvando}
        onChange={(evento) => alternar(evento.target.checked)}
      />
      {salvando ? 'Salvando…' : filme.assistido ? 'Assistido' : 'Marcar como assistido'}
    </label>
  )
}
