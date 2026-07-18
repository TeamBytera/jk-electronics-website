"use client"

import React, { useEffect, useRef } from 'react'
import { motion, useInView, useAnimation } from 'framer-motion'

interface RevealProps {
  children: React.ReactNode
  width?: 'fit-content' | '100%'
  delay?: number
  duration?: number
  className?: string
}

export function Reveal({
  children,
  width = '100%',
  delay = 0,
  duration = 0.5,
  className = ''
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const mainControls = useAnimation()

  useEffect(() => {
    if (isInView) {
      mainControls.start('visible')
    }
  }, [isInView, mainControls])

  const isFullHeight = className.includes('h-full')

  return (
    <div ref={ref} className={className} style={{ position: 'relative', width }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 }
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration, delay }}
        className={isFullHeight ? 'h-full' : ''}
      >
        {children}
      </motion.div>
    </div>
  )
}
