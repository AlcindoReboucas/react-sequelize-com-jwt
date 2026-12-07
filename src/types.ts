
export interface Filme {
  id: number
  titulo: string
  ano: number
  nota: number
  sinopse: string
  capa: string
  assistido: boolean
  Comentarios?: Comentario[] 
}

export interface Comentario {
  id: number
  nome: string
  texto: string
  usuarioId: number | null
  createdAt: string 
}
