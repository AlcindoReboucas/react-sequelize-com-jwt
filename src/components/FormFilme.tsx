'use client'

import { useState } from 'react'
import type { Filme } from '@/types'

interface Props {
  filme?: Filme 
  textoBotao: string
  action: (formData: FormData) => void
}


export default function FormFilme({ filme, textoBotao, action }: Props) {
  const [capa, setCapa] = useState(filme?.capa ?? '') 

  return (
    <form className="formulario" action={action}>
      {filme && <input type="hidden" name="id" value={filme.id} />}
      <input name="titulo" placeholder="Título" defaultValue={filme?.titulo} required />
      <input name="ano" type="number" placeholder="Ano" defaultValue={filme?.ano} />
      <input name="nota" type="number" step="0.1" min="0" max="10" placeholder="Nota" defaultValue={filme?.nota} />
      <div className="campo-capa">
        <input
          name="capa"
          placeholder="Capa: https://... ou /media/arquivo.jpg"
          value={capa}
          onChange={(e) => setCapa(e.target.value)}
        />
        {capa && <img className="previa-capa" src={capa} alt="Prévia da capa" />}
      </div>
      <textarea name="sinopse" placeholder="Sinopse" defaultValue={filme?.sinopse} />
      <button type="submit">{textoBotao}</button>
    </form>
  )
}
