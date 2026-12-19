"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, MessageCircle, ArrowLeft, CheckCircle2, AlertTriangle, HelpCircle, ImageOff } from 'lucide-react'
import type { CatalogProduct } from '@/lib/products-api'

interface ProductDetailProps {
  product: CatalogProduct
}

export function ProductDetail({ product }: ProductDetailProps) {
  // Gallery: every photo, or the cover alone.
  const images = product.additionalImages?.length
    ? product.additionalImages
    : product.image
      ? [{ src: product.image, alt: product.imageAlt }]
      : []
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex] ?? images[0]

  const handlePrevImage = () => setActiveIndex((i) => (i - 1 + images.length) % images.length)
  const handleNextImage = () => setActiveIndex((i) => (i + 1) % images.length)

  // State for selected sub-model (defaults to first model if available)
  const models = product.models || []
  const [selectedModel, setSelectedModel] = useState(models[0] || null)

  // Status style helper
  const getAvailabilityBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case 'IN STOCK':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/90 border border-emerald-500 px-3 py-1 font-sans text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-emerald-950/20">
            <CheckCircle2 className="h-3.5 w-3.5" />
            In Stock
          </span>
        )
      case 'LIMITED':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600/90 border border-amber-500 px-3 py-1 font-sans text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-amber-950/20">
            <AlertTriangle className="h-3.5 w-3.5" />
            Limited Stock
          </span>
        )
      case 'PRE-ORDER':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/90 border border-rose-500 px-3 py-1 font-sans text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-rose-950/20">
            <HelpCircle className="h-3.5 w-3.5" />
            Pre-Order
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-600/90 border border-slate-500 px-3 py-1 font-sans text-xs font-semibold uppercase tracking-wider text-white">
            Out of Stock
          </span>
        )
    }
  }

  // Pre-fill WhatsApp message text based on selected model
  const inquiryText = selectedModel
    ? `Hi JK Electronics, I am interested in purchasing the "${product.name}" - Model: "${selectedModel.name}". Please let me know the price and if I can install it at your shop.`
    : `Hi JK Electronics, I am interested in purchasing the "${product.name}". Please let me know the price and if I can install it at your shop.`

  const whatsappUrl = `https://wa.me/94770383637?text=${encodeURIComponent(inquiryText)}`

  return (
    <div className="relative min-h-screen bg-slate-950 pt-28 pb-20 font-sans text-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs & Back Button */}
        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between border-b border-white/5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-[#E11D2E]">{product.category}</span>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-[#E11D2E] transition-colors self-start"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
        </div>

        {/* Two-Column Details Grid */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left Column (Images Gallery) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Image Container */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900 aspect-[4/3] shadow-2xl group">
              {activeImage ? (
                <img
                  src={activeImage.src}
                  alt={activeImage.alt || product.name}
                  className="h-full w-full object-cover opacity-90 transition-all duration-300"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-slate-700">
                  <ImageOff className="h-12 w-12" aria-hidden="true" />
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />

              {/* Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/60 text-white backdrop-blur-sm transition-all hover:bg-slate-950 hover:border-[#E11D2E] hover:text-[#E11D2E] hover:scale-105 active:scale-95 shadow-lg"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/60 text-white backdrop-blur-sm transition-all hover:bg-slate-950 hover:border-[#E11D2E] hover:text-[#E11D2E] hover:scale-105 active:scale-95 shadow-lg"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails grid */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    aria-label={`Show photo ${idx + 1}`}
                    aria-pressed={activeIndex === idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative overflow-hidden rounded-xl border aspect-[4/3] bg-slate-900 transition-all ${
                      activeIndex === idx
                        ? 'border-[#E11D2E] scale-[0.98] ring-1 ring-[#E11D2E]/50'
                        : 'border-white/5 hover:border-white/20'
                    }`}
                  >
                    <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column (Info panel) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Category tag */}
              <span className="font-display text-xs font-bold uppercase tracking-widest text-[#E11D2E]">
                {"// "}{product.category}
              </span>

              {/* Title */}
              <h1 className="mt-2.5 font-display text-3xl font-semibold uppercase tracking-wider text-white sm:text-4xl md:text-5xl leading-tight">
                {product.name}
              </h1>

              {/* Descriptions */}
              <div className="mt-6 space-y-4 text-slate-400 text-sm leading-relaxed sm:text-base">
                <p>{product.description}</p>
                {product.price && (
                  <p className="font-display text-2xl tracking-wider text-white">{product.price}</p>
                )}
                {product.descriptionHtml && (
                  // Safe to insert: the API keeps only a few formatting tags, without attributes.
                  <div
                    className="space-y-3 border-t border-white/5 pt-4 text-xs text-slate-400 sm:text-sm [&_h3]:font-display [&_h3]:text-base [&_h3]:uppercase [&_h3]:tracking-wider [&_h3]:text-white [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:text-slate-200 [&_ul]:list-disc"
                    dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                  />
                )}
              </div>

              {/* Specs & Features List */}
              {product.features && product.features.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                    Key Specifications
                  </h3>
                  <ul className="mt-3 grid gap-2.5 grid-cols-1 sm:grid-cols-2 text-xs text-slate-400">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E] mt-1.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Models & Availability Selection */}
              {models.length > 0 && (
                <div className="mt-8 border-t border-white/5 pt-6">
                  <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                    Select Bulb / Fitment Model
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Click on a model to inspect its current store availability:
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {models.map((model) => (
                      <button
                        key={model.name}
                        onClick={() => setSelectedModel(model)}
                        className={`rounded-lg px-4 py-2.5 font-sans text-xs font-semibold uppercase tracking-wide border transition-all ${
                          selectedModel?.name === model.name
                            ? 'bg-[#E11D2E]/10 border-[#E11D2E] text-white'
                            : 'border-white/5 bg-slate-900 text-slate-400 hover:border-white/10 hover:text-white'
                        }`}
                      >
                        {model.name}
                      </button>
                    ))}
                  </div>

                  {/* Selected Model Availability Display */}
                  {selectedModel && (
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-white/5 bg-slate-900/60 p-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Selected Model
                        </span>
                        <p className="text-sm font-semibold text-white mt-0.5">
                          {selectedModel.name}
                        </p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          Availability
                        </span>
                        {getAvailabilityBadge(selectedModel.availability)}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="mt-10 border-t border-white/5 pt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#25D366] py-4 font-display text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-[#25D366]/20 transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-5 w-5 fill-white text-[#25D366]" />
                Enquire via WhatsApp
              </a>
              <p className="text-[11px] text-slate-500 text-center mt-3">
                Need expert fitting? Mention your car model in the chat for custom installation packages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
