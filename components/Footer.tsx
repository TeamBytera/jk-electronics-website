import React from 'react'
import Link from 'next/link'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from 'lucide-react'
import { Logo } from './Logo'
import {
  BUSINESS,
  NAV_LINKS,
  HOURS,
  WHATSAPP_LINK,
  TEL_LINK,
  MAIL_LINK,
  FACEBOOK_LINK,
  INSTAGRAM_LINK,
  YOUTUBE_LINK,
} from '../data/site'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-900 font-sans">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* About column */}
        <div className="lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Vehicle headlights, custom lighting, horns and automotive electrical
            services in Nugegoda. Genuine parts, expert fitting.
          </p>
          <div className="mt-5 flex gap-3 items-center">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="transition-transform hover:scale-110"
            >
              <img
                src="/images/icons8-whatsapp-48.png"
                alt="WhatsApp"
                className="h-8 w-8 object-contain"
              />
            </a>
            <a
              href={FACEBOOK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transition-transform hover:scale-110"
            >
              <img
                src="/images/icons8-facebook-48.png"
                alt="Facebook"
                className="h-8 w-8 object-contain"
              />
            </a>
            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-transform hover:scale-110"
            >
              <img
                src="/images/icons8-instagram-48.png"
                alt="Instagram"
                className="h-8 w-8 object-contain"
              />
            </a>
            <a
              href={YOUTUBE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="transition-transform hover:scale-110"
            >
              <img
                src="/images/icons8-youtube-48.png"
                alt="YouTube"
                className="h-8 w-8 object-contain"
              />
            </a>
          </div>
        </div>

        {/* Links column */}
        <div>
          <h3 className="font-display text-xl font-normal uppercase tracking-wider text-white">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  href={link.to}
                  className="text-sm text-slate-400 transition-colors hover:text-[#E11D2E]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact column */}
        <div>
          <h3 className="font-display text-xl font-normal uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" />
              <span>
                {BUSINESS.address}
                <br />
                <span className="text-slate-500">({BUSINESS.addressNote})</span>
              </span>
            </li>
            <li>
              <a
                href={TEL_LINK}
                className="flex items-center gap-3 transition-colors hover:text-[#E11D2E]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E11D2E]" />
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={MAIL_LINK}
                className="flex items-center gap-3 transition-colors hover:text-[#E11D2E]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E11D2E]" />
                {BUSINESS.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours column */}
        <div>
          <h3 className="font-display text-xl font-normal uppercase tracking-wider text-white">
            Opening Hours
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            {HOURS.map((h) => (
              <li
                key={h.day}
                className="flex items-start justify-between gap-3"
              >
                <span className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#E11D2E]" />
                  {h.day}
                </span>
                <span className="text-right text-slate-200">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 bg-slate-950/40">
        <p className="mx-auto max-w-7xl px-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. ·
          We accept CocoPay &amp; MintPay
        </p>
      </div>
    </footer>
  )
}
