import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Terminal, Zap } from 'lucide-react'
const icons: Record<string, React.ComponentType<{className?: string}>> = { Terminal, Zap }

function resolveLinkTarget(href?: string, target?: string): { target?: string; rel?: string } {
  if (target === "_self") return {}
  if (target === "_blank") return { target: "_blank", rel: "noopener noreferrer" }
  return /^(?:https?:)?\/\/|^mailto:|^tel:/i.test(href || "") ? { target: "_blank", rel: "noopener noreferrer" } : {}
}

interface CardDeckProps {
  sectionId?: string
  bgImage?: { src: string; alt: string }
  cards?: Array<{ id?: string; icon?: string; name: string; price?: number; period?: string; features: string[]; highlighted?: boolean; cta?: { label?: string; href?: string; target?: string; className?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }; _iconColor?: string; _iconSizeClass?: string; _subZoneClasses?: Record<string, string>; _videoEmbed?: string; [key: string]: unknown }>
}

export function CardDeck({ sectionId, bgImage, cards = [] }: CardDeckProps) {
  return (
    <section id={sectionId} data-section-id={sectionId} data-animate={sectionId} className="flex flex-col items-center justify-center bg-background py-20 px-6 relative overflow-hidden min-h-screen">
      {bgImage && (
      <div data-animate="bg-image-ef8133sjfw" className="bg-gradient-to-br from-muted via-muted/80 to-muted/60 flex flex-col items-center justify-center text-muted-foreground aspect-video border-2 border-dashed border-muted-foreground/20 transition-colors hover:border-muted-foreground/40 absolute inset-0 z-0 w-full h-full object-cover" role="img" aria-label="Image placeholder"><svg className="w-12 h-12 mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg><span className="text-sm font-medium opacity-60">Add image</span></div>
)}
      <div data-animate="w-container-ef8133sjfw" className="relative z-10 container mx-auto flex flex-col items-center">
        <h1 data-animate="headline-ef8133sjfw" className="mb-[clamp(3rem,6vh,5rem)] overflow-clip pb-[0.06em] text-foreground font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] md:leading-[1.05]">Start locally. Pay when your team shares traces.</h1>
        <div data-animate="cards-ef8133sjfw" className="relative flex justify-center items-center min-h-[clamp(400px,55vh,600px)] w-full max-w-5xl card-fan">
          {(cards || []).map((step, i) => {
  const num = i + 1
  const isOdd = num % 2 === 1
  const isLast = i === (cards || []).length - 1
  return (
    <Card key={step.id || i} data-animate={`card-${step.id}`} className={`absolute sm:aspect-[5/7] w-[clamp(220px,22vw,280px)] flex flex-col p-0 focus:outline-none cursor-pointer ${(step._cardClasses || '') + ' ' + (step._wrapperClasses || '') + ' ' + (step.highlighted ? 'border-primary shadow-lg' : '')}`} tabIndex={0}>
            <CardHeader data-animate={`card-${step.id}-header`}>
              {step.icon && (
              <div data-animate={`card-${step.id}-icon`} className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                {step.icon && icons[step.icon] && (() => { const I = icons[step.icon]; return <I className="w-8 h-8" /> })()}
              </div>
)}
              <h3 data-animate={`card-${step.id}-title`} className="whitespace-pre-line text-lg font-bold tracking-tight" aria-label={step.name}>{step.name}</h3>
              <div data-animate={`card-${step.id}-price`} className="mt-2">
                <span data-animate={`card-${step.id}-price`} className="whitespace-pre-line text-3xl font-bold text-foreground">{typeof step.price === "number" ? `$${step.price}` : step.price}</span>
                {step.period && (
                <span data-animate={`card-${step.id}-period`} className="whitespace-pre-line text-sm text-muted-foreground">{step.period}</span>
)}
              </div>
            </CardHeader>
            <CardContent data-animate={`card-${step.id}-features`}>
              <ul data-animate={`card-${step.id}-features`} className="space-y-1.5 text-sm">
                {(step.features || []).map((f, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter data-animate={`card-${step.id}-cta`} className="mt-auto">
              <Button data-animate={`card-${step.id}-cta`} variant={step.cta?.variant as any} size={step.cta?.size as any || "lg"} aria-label={step.cta?.size === 'icon' ? step.cta?.label : undefined} className="w-full" asChild={!!step.cta?.href}>
                {step.cta?.href ? <a href={step.cta?.href} {...resolveLinkTarget(step.cta?.href, step.cta?.target)}>{step.cta?.icon && step.cta?.iconPosition !== 'right' && icons[step.cta?.icon] && (() => { const IcoL = icons[step.cta?.icon]; return <IcoL className="h-4 w-4" /> })()}{step.cta?.size !== 'icon' ? step.cta?.label : null}{step.cta?.icon && step.cta?.iconPosition === 'right' && icons[step.cta?.icon] && (() => { const IcoR = icons[step.cta?.icon]; return <IcoR className="h-4 w-4" /> })()}</a> : <>{step.cta?.icon && step.cta?.iconPosition !== 'right' && icons[step.cta?.icon] && (() => { const IcoL = icons[step.cta?.icon]; return <IcoL className="h-4 w-4" /> })()}{step.cta?.size !== 'icon' ? step.cta?.label : null}{step.cta?.icon && step.cta?.iconPosition === 'right' && icons[step.cta?.icon] && (() => { const IcoR = icons[step.cta?.icon]; return <IcoR className="h-4 w-4" /> })()}</>}
              </Button>
            </CardFooter>
    </Card>
  )
})}
        </div>
      </div>
    </section>
  )
}
