import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Topo from '@/components/Topo'
import './globals.css'

export const metadata: Metadata = {
  title: 'Filmes Nacionais',
  description: 'Organize sua coleção de filmes nacionais e acompanhe o que você já assistiu.',
  icons: '/favicon.svg',
}

interface Props {
  children: ReactNode 
}


export default function Layout({ children }: Props) {
  return (
    <html lang="pt-BR">
      <body>
        <main className="app">
          <Topo />
       
          {children}
        </main>
      </body>
    </html>
  )
}
