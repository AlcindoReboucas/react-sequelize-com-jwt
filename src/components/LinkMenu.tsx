'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'


export default function LinkMenu({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname() 
  return (
    <Link href={href} className={pathname === href ? 'active' : undefined}>
      {children}
    </Link>
  )
}
