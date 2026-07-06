'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Menu, X, Mail } from 'lucide-react'

const navLinks = [
  { href: '#about', label: '关于我们' },
  { href: '#vision', label: '企业愿景' },
  { href: '#services', label: '核心服务' },
  { href: '#contact', label: '联系我们' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('about')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const updateState = () => {
      setScrolled(window.scrollY > 24)
      const sections = Array.from(document.querySelectorAll('section[id]')) as HTMLElement[]
      let current = 'about'
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= 120 && rect.bottom > 120) {
          current = section.id
        }
      })
      setActiveId(current)
    }

    updateState()
    window.addEventListener('scroll', updateState, { passive: true })
    window.addEventListener('resize', updateState)
    return () => {
      window.removeEventListener('scroll', updateState)
      window.removeEventListener('resize', updateState)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#04101c]/85 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="源筠昇智慧科技首页">
          <Image
            src="/YKS.webp"
            alt="源筠昇智慧科技 YKS Intelligence Technology 标志"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover ring-1 ring-[#fbbf24]/40"
          />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-serif-cn text-base font-semibold text-white">
              源筠昇智慧科技
            </span>
            <span className="text-[11px] tracking-wider text-white/55">
              YKS INTELLIGENCE TECHNOLOGY
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="主导航">
          {navLinks.map((l) => {
            const active = activeId === l.href.slice(1)
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`nav-underline text-sm text-white/75 transition-colors hover:text-white ${
                  active ? 'active' : ''
                }`}
              >
                {l.label}
              </a>
            )
          })}
        </nav>

        <a
          href="mailto:contact@yksit.com"
          className="hidden items-center gap-2 rounded-full border border-[#fbbf24]/40 bg-[#fbbf24]/10 px-5 py-2 text-sm font-medium text-[#fde68a] transition-all hover:bg-[#fbbf24]/20 hover:shadow-[0_0_24px_-6px_rgba(251,191,36,0.6)] md:inline-flex"
        >
          <Mail className="h-4 w-4" />
          合作咨询
        </a>

        <button
          type="button"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/90 ring-1 ring-white/15 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          className="mx-4 mt-3 rounded-2xl border border-white/10 bg-[#04101c]/95 p-4 backdrop-blur-xl md:hidden"
          aria-label="移动端导航"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((l) => {
              const active = activeId === l.href.slice(1)
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`block rounded-lg px-4 py-3 text-sm transition-colors ${
                      active
                        ? 'bg-white/10 text-white'
                        : 'text-white/80 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              )
            })}
            <li>
              <a
                href="mailto:contact@yksit.com"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center gap-2 rounded-lg bg-[#fbbf24]/15 px-4 py-3 text-sm font-medium text-[#fde68a]"
              >
                <Mail className="h-4 w-4" /> contact@yksit.com
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
