"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle, CalendarCheck } from 'lucide-react'
import { Logo } from './Logo'
import { SiteNotice } from './SiteNotice'
import { ThemeToggle } from './ThemeToggle'
import { SantaSleigh } from './Christmas'
import { NAV_LINKS, WHATSAPP_LINK } from '../data/site'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-slate-950/90 backdrop-blur-md shadow-lg shadow-black/30'
          : 'bg-gradient-to-b from-slate-950/80 to-transparent'
      }`}
    >
      <SiteNotice />
      <SantaSleigh hidden={scrolled || open} />
      <nav className="mx-auto flex max-w-page items-center justify-between gap-3 px-3 py-3 min-[380px]:px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="JK Electronics home" onClick={() => setOpen(false)} className="min-w-0">
          <Logo />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.to
            return (
              <li key={link.to}>
                <Link
                  href={link.to}
                  className={`relative rounded-md px-4 py-2 font-sans text-[0.9375rem] font-semibold tracking-wide transition-colors ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-[#E11D2E] shadow-[0_0_10px_rgba(225,29,46,0.8)]"
                    />
                  )}
                </Link>
              </li>
            )
          })}
          <li className="ml-2">
            <ThemeToggle />
          </li>
          <li className="ml-1">
            <Link
              href="/book"
              aria-current={pathname === '/book' ? 'page' : undefined}
              className="inline-flex items-center gap-2 rounded-md bg-[#E11D2E] px-4 py-2 font-sans text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_15px_rgba(225,29,46,0.4)] transition-all hover:scale-[1.03] hover:bg-[#b81422]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book a Visit
            </Link>
          </li>
        </ul>

        {/* Mobile: Book button stays visible next to the menu toggle */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
        <Link
          href="/book"
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#E11D2E] px-2.5 py-2 font-sans text-xs min-[380px]:px-3 font-bold uppercase tracking-wider text-white shadow-[0_0_12px_rgba(225,29,46,0.4)]"
        >
          <CalendarCheck className="hidden h-4 w-4 min-[380px]:block" aria-hidden="true" />
          Book
        </Link>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-slate-900 hover:text-white lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: 'auto',
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.25,
            }}
            className="overflow-hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.to
                return (
                  <li key={link.to}>
                    <Link
                      href={link.to}
                      onClick={() => setOpen(false)}
                      className={`block rounded-md px-4 py-3 font-sans text-base font-semibold tracking-wide transition-colors ${
                        isActive
                          ? 'bg-[#E11D2E]/15 text-white border-l-4 border-[#E11D2E]'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
              <li className="flex items-center justify-between rounded-md px-4 py-2">
                <span className="font-sans text-base font-semibold tracking-wide text-slate-300">Light / dark mode</span>
                <ThemeToggle />
              </li>
              <li className="pt-2">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-3 font-sans text-sm font-semibold tracking-wide text-white shadow-[0_0_15px_rgba(37,211,102,0.3)] hover:scale-[1.01] transition-transform"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Contact on WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
