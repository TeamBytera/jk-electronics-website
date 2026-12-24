import React from 'react'
import Link from 'next/link'
import { ArrowLeft, AlertTriangle } from 'lucide-react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Page not found | JK Electronics',
  description: 'This page does not exist. Go to the home page or contact the shop.',
  path: '/404',
  canonical: false,
})

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
      {/* Warning Box */}
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E11D2E]/10 border border-[#E11D2E]/30 text-[#E11D2E] shadow-[0_0_30px_rgba(225,29,46,0.2)] animate-pulse">
        <AlertTriangle className="h-10 w-10" />
      </div>

      <h1 className="mt-8 font-sans text-8xl font-black tracking-tighter text-white sm:text-9xl">
        404
      </h1>
      
      <h2 className="mt-4 font-sans text-2xl font-black uppercase tracking-wider text-white sm:text-3xl">
        Route Not Found
      </h2>

      <p className="mt-4 max-w-md text-base text-slate-400 leading-relaxed">
        It looks like you&apos;ve gone off-road. The page you are looking for doesn&apos;t exist, has been moved, or is temporarily unavailable.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/"
          className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#E11D2E] px-6 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-[1.03] hover:bg-[#b81422] shadow-[0_0_20px_rgba(225,29,46,0.4)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-6 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-white backdrop-blur transition-all hover:scale-[1.03] hover:border-[#E11D2E] hover:text-[#E11D2E]"
        >
          Contact Shop
        </Link>
      </div>
    </div>
  )
}
