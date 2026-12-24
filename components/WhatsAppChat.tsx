"use client"

import React from 'react'
import { MessageCircle } from 'lucide-react'
import { WHATSAPP_LINK } from '@/data/site'

// Floating WhatsApp Button Component (Fixed bottom-right, pulsing animation)
export function FloatingWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[calc(1.5rem+var(--welcome-bar-height,0px))] right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition-all hover:bg-[#20ba5a] hover:scale-110 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-slate-950"
    >
      {/* Subtle pulse ring animation */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping group-hover:animate-none opacity-75 pointer-events-none" />
      
      {/* Lucide MessageCircle icon styled as WhatsApp */}
      <MessageCircle className="relative h-7 w-7 fill-white text-[#25D366] transition-transform duration-300 group-hover:rotate-12" />
    </a>
  )
}

// CTA Button Component (Styled consistently with the website's tech-automotive buttons)
interface WhatsAppCTAButtonProps {
  className?: string
  text?: string
}

export function WhatsAppCTAButton({
  className = '',
  text = 'Chat on WhatsApp'
}: WhatsAppCTAButtonProps) {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-widest text-white shadow-lg shadow-[#25D366]/20 transition-all hover:bg-[#20ba5a] hover:scale-[1.02] active:scale-[0.98] ${className}`}
    >
      <MessageCircle className="h-5 w-5 fill-white text-[#25D366]" />
      {text}
    </a>
  )
}
