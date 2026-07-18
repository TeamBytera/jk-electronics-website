import { notFound } from 'next/navigation'
import { PRODUCTS } from '@/data/site'
import { ProductDetail } from '@/components/ProductDetail'
import { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) return {}

  return {
    title: `${product.name} | JK Electronics`,
    description: product.description,
  }
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product} />
}
