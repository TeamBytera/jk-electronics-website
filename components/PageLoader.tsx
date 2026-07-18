"use client"

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function PageLoader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Hide the loader once the client hydration is finished and the page is loaded
    const handleLoad = () => {
      // Small timeout for smooth experience
      setTimeout(() => setLoading(false), 500)
    }

    if (document.readyState === 'complete') {
      handleLoad()
    } else {
      window.addEventListener('load', handleLoad)
      // Fallback in case load event doesn't trigger quickly
      const timer = setTimeout(handleLoad, 900)
      return () => {
        window.removeEventListener('load', handleLoad)
        clearTimeout(timer)
      }
    }
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 font-sans"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="loader" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-[#E11D2E] animate-pulse">
              Loading
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
