import jwt from 'jsonwebtoken'

const SEGREDO = process.env.JWT_SEGREDO ?? 'segredo-de-aula-nao-use-em-producao'


export interface DadosDoToken {
  id: number
  nome: string
  email: string
}


export function gerarToken(dados: DadosDoToken) {
  return jwt.sign(dados, SEGREDO, { expiresIn: '1h' }) 
}


export function verificarToken(token: string) {
  try {
    return jwt.verify(token, SEGREDO) as DadosDoToken & { iat: number; exp: number }
  } catch {
    return null
  }
}
