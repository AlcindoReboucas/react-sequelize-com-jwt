'use server'

import bcrypt from 'bcryptjs'
import { refresh } from 'next/cache'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { Comentario } from './db/Comentario'
import { Filme } from './db/Filme'
import { Usuario } from './db/Usuario'
import { gerarToken } from './lib/jwt'
import { COOKIE_TOKEN, usuarioLogado } from './lib/sessao'
import type { Filme as TipoFilme } from './types'


function voltarCom(pagina: string, tipo: 'erro' | 'ok', mensagem: string): never {
  const separador = pagina.includes('?') ? '&' : '?' // a página pode já ter ?editar=...
  redirect(`${pagina}${separador}${tipo}=${encodeURIComponent(mensagem)}`)
}

async function exigirLogin() {
  const usuario = await usuarioLogado()
  if (!usuario) voltarCom('/login', 'erro', 'Faça login para continuar')
  return usuario
}

function simples<T>(dados: unknown): T {
  return JSON.parse(JSON.stringify(dados))
}


export async function cadastrar(formData: FormData) {
  const nome = String(formData.get('nome') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const senha = String(formData.get('senha') ?? '')

  if (!nome || !email || !senha) voltarCom('/cadastro', 'erro', 'Preencha todos os campos')
  if (await Usuario.findOne({ where: { email } })) {
    voltarCom('/cadastro', 'erro', 'Este email já está cadastrado')
  }
  const hash = await bcrypt.hash(senha, 10)
  await Usuario.create({ nome, email, senha: hash })

  voltarCom('/login', 'ok', 'Cadastro feito! Agora é só entrar')
}






export async function entrar(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const senha = String(formData.get('senha') ?? '')




  const usuario = await Usuario.findOne({ where: { email } })
  const senhaCerta = usuario && (await bcrypt.compare(senha, usuario.get('senha') as string))
  if (!usuario || !senhaCerta) {
    
    voltarCom('/login', 'erro', 'Email ou senha incorretos')
  }


  const token = gerarToken({
    id: usuario.get('id') as number,
    nome: usuario.get('nome') as string,
    email: usuario.get('email') as string,
  })

  ;(await cookies()).set(COOKIE_TOKEN, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production', 
    maxAge: 60 * 60,
    path: '/',
  })

  redirect('/')
}

// Logout: com JWT, o servidor não guarda sessão nenhuma. Sair é só apagar o cookie do navegador.
export async function sair() {
  ;(await cookies()).delete(COOKIE_TOKEN)
  redirect('/')
}

// ---------- Filmes ----------

// Lista todos os filmes  (SELECT * FROM Filmes)
export async function listarFilmes() {
  return simples<TipoFilme[]>(await Filme.findAll())
}

// Busca um filme pelo id, junto com os comentários dele (mais novos primeiro)
// O "include" faz um JOIN entre Filmes e Comentarios
export async function buscarFilme(id: number) {
  const filme = await Filme.findByPk(id, {
    include: Comentario,
    order: [[Comentario, 'createdAt', 'DESC']],
  })
  return filme ? simples<TipoFilme>(filme) : null
}

// Dados do formulário de filme, já conferidos
function lerFilme(formData: FormData, voltarPara: string) {
  const titulo = String(formData.get('titulo') ?? '').trim()
  if (!titulo) voltarCom(voltarPara, 'erro', 'O título é obrigatório')
  const numero = (campo: string) => {
    const valor = String(formData.get(campo) ?? '').trim()
    return valor ? Number(valor) : null
  }
  return {
    titulo,
    ano: numero('ano'),
    nota: numero('nota'),
    capa: String(formData.get('capa') ?? '').trim(),
    sinopse: String(formData.get('sinopse') ?? '').trim(),
  }
}

// Cadastra um filme novo  (INSERT INTO Filmes ...) e abre a página dele
export async function criarFilme(formData: FormData) {
  await exigirLogin()
  const filme = await Filme.create(lerFilme(formData, '/cadastrar'))
  redirect(`/filmes/${filme.get('id')}`)
}

// Altera um filme que já existe  (UPDATE Filmes SET ... WHERE id = ?)
export async function editarFilme(formData: FormData) {
  await exigirLogin()
  const id = Number(formData.get('id'))
  const filme = await Filme.findByPk(id)
  if (!filme) voltarCom('/', 'erro', 'Filme não encontrado')

  await filme.update(lerFilme(formData, `/filmes/${id}/editar`))
  redirect(`/filmes/${id}`)
}


export async function excluirFilme(formData: FormData) {
  await exigirLogin()
  const id = Number(formData.get('id'))
  await Comentario.destroy({ where: { FilmeId: id } }) // primeiro os comentários
  await Filme.destroy({ where: { id } })
  redirect('/')
}

export async function marcarAssistido(id: number, assistido: boolean) {
  await exigirLogin()
  await Filme.update({ assistido }, { where: { id } })
  refresh() 
}


async function comentarioDoUsuario(formData: FormData) {
  const usuario = await exigirLogin()
  const filmeId = Number(formData.get('filmeId'))

  const comentario = await Comentario.findByPk(Number(formData.get('id')))
  if (!comentario) voltarCom(`/filmes/${filmeId}`, 'erro', 'Comentário não encontrado')
  if (comentario.get('usuarioId') !== usuario.id) {
    voltarCom(`/filmes/${filmeId}`, 'erro', 'Você só pode mexer nos seus próprios comentários')
  }
  return { comentario, filmeId }
}

export async function criarComentario(formData: FormData) {
  const usuario = await exigirLogin()
  const filmeId = Number(formData.get('filmeId'))
  const texto = String(formData.get('texto') ?? '').trim()
  if (!texto) voltarCom(`/filmes/${filmeId}`, 'erro', 'Escreva o comentário')

  await Comentario.create({ nome: usuario.nome, texto, usuarioId: usuario.id, FilmeId: filmeId })

  refresh() 
  voltarCom(`/filmes/${filmeId}`, 'ok', 'Comentário criado com sucesso')
}


export async function editarComentario(formData: FormData) {
  const { comentario, filmeId } = await comentarioDoUsuario(formData)
  const texto = String(formData.get('texto') ?? '').trim()
  if (!texto) voltarCom(`/filmes/${filmeId}?editar=${comentario.get('id')}`, 'erro', 'Escreva o comentário')

  await comentario.update({ texto })

  refresh()
  voltarCom(`/filmes/${filmeId}`, 'ok', 'Comentário editado')
}

export async function excluirComentario(formData: FormData) {
  const { comentario, filmeId } = await comentarioDoUsuario(formData)
  await comentario.destroy()

  refresh()
  voltarCom(`/filmes/${filmeId}`, 'ok', 'Comentário excluído')
}
