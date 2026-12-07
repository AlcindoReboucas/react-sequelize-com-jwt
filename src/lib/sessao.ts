import { cookies } from 'next/headers'
import { verificarToken } from './jwt'

export const COOKIE_TOKEN = 'token'


export async function usuarioLogado() {
  const token = (await cookies()).get(COOKIE_TOKEN)?.value
  if (!token) return null
  const dados = verificarToken(token)
  if (!dados) return null
  return { ...dados, token }
}
