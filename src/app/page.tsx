import { Suspense } from 'react'
import HeroHeader from '@/components/home/HeroHeader'
import EtfCategoryGrid from '@/components/home/EtfCategoryGrid'

export default function HomePage() {
  return (
    <div className="space-y-6">
      <HeroHeader />
      <Suspense>
        <EtfCategoryGrid />
      </Suspense>
    </div>
  )
}
