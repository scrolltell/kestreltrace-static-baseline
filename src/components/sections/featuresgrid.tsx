import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Zap, Monitor, Search } from 'lucide-react'
const icons: Record<string, React.ComponentType<{className?: string}>> = { Zap, Monitor, Search }

interface FeaturesGridProps {
  sectionId?: string
  bgImage?: { src: string; alt: string }
  badge?: string
  features?: Array<{ id?: string; title: string; description: string; icon?: string; _iconColor?: string; _iconSizeClass?: string; _subZoneClasses?: Record<string, string>; _videoEmbed?: string; [key: string]: unknown }>
}

export function FeaturesGrid({ sectionId, bgImage, badge, features = [] }: FeaturesGridProps) {
  return (
    <section id={sectionId} data-section-id={sectionId} data-animate={sectionId} className="relative flex flex-col items-center justify-center bg-background py-20 px-6">
      {bgImage && (
      <div data-animate="bg-image-JAhuOJsxAd" className="bg-gradient-to-br from-muted via-muted/80 to-muted/60 flex flex-col items-center justify-center text-muted-foreground aspect-video border-2 border-dashed border-muted-foreground/20 transition-colors hover:border-muted-foreground/40 absolute inset-0 z-0 w-full h-full object-cover" role="img" aria-label="Image placeholder"><svg className="w-12 h-12 mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg><span className="text-sm font-medium opacity-60">Add image</span></div>
)}
      <div data-animate="w-container-JAhuOJsxAd" className="relative z-10 container mx-auto">
        <div data-animate="w-header-JAhuOJsxAd" className="text-center max-w-3xl mx-auto mb-12">
          {badge && (
          <Badge data-animate="badge-JAhuOJsxAd" className="mb-4" variant="secondary">{badge}</Badge>
)}
          <h1 data-animate="headline-JAhuOJsxAd" className="mb-4 text-foreground font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] md:leading-[1.05]">Drop into the stack you already run.</h1>
          <p data-animate="subheadline-JAhuOJsxAd" className="text-muted-foreground text-lg sm:text-xl md:text-2xl">One trace timeline across OpenAI, Anthropic, and Vercel AI SDK with sub-2ms capture overhead.</p>
        </div>
        <div data-animate="features-JAhuOJsxAd" className="grid items-start gap-8 mx-auto w-full grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] max-w-[1264px] [&:has(>_:nth-child(2):last-child)]:max-w-[832px] [&:has(>_:first-child:last-child)]:max-w-[400px]">
          {(features || []).map((step, i) => {
  const num = i + 1
  const isOdd = num % 2 === 1
  const isLast = i === (features || []).length - 1
  return (
    <Card key={step.id || i} data-animate={`feature-${step.id}`} className="h-full" data-order={step.order}>
            <CardHeader>
              {step.icon && (
              <div data-animate={`feature-${step.id}-icon`} className="text-primary mb-2">
                {step.icon && icons[step.icon] && (() => { const I = icons[step.icon]; return <I className="w-8 h-8" /> })()}
              </div>
)}
              <div data-animate={`feature-${step.id}-title`} className="font-semibold tracking-tight text-lg">{step.title}</div>
              {step.description && (
              <div data-animate={`feature-${step.id}-desc`} className="text-sm text-muted-foreground">{step.description}</div>
)}
            </CardHeader>
    </Card>
  )
})}
        </div>
      </div>
    </section>
  )
}
