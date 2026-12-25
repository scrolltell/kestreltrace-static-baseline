import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
const icons: Record<string, React.ComponentType<{className?: string}>> = {}

function resolveLinkTarget(href?: string, target?: string): { target?: string; rel?: string } {
  if (target === "_self") return {}
  if (target === "_blank") return { target: "_blank", rel: "noopener noreferrer" }
  return /^(?:https?:)?\/\/|^mailto:|^tel:/i.test(href || "") ? { target: "_blank", rel: "noopener noreferrer" } : {}
}

interface HeroCenteredProps {
  sectionId?: string
  bgImage?: { src: string; alt: string }
  badge?: string
  ctaButton?: { label: string; href?: string; target?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }
  secondaryButton?: { label: string; href?: string; target?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }
}

export function HeroCentered({ sectionId, bgImage, badge, ctaButton, secondaryButton }: HeroCenteredProps) {
  return (
    <section id={sectionId} data-section-id={sectionId} data-animate={sectionId} className="relative flex items-center justify-center bg-background min-h-[700px] py-20 px-6">
      {bgImage && (
      <div data-animate="bg-image-HcbjESWCwl" className="bg-gradient-to-br from-muted via-muted/80 to-muted/60 flex flex-col items-center justify-center text-muted-foreground aspect-video border-2 border-dashed border-muted-foreground/20 transition-colors hover:border-muted-foreground/40 absolute inset-0 z-0 w-full h-full object-cover" role="img" aria-label="Image placeholder"><svg className="w-12 h-12 mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg><span className="text-sm font-medium opacity-60">Add image</span></div>
)}
      <div data-animate="w-container-HcbjESWCwl" className="relative z-10 container mx-auto">
        <div data-animate="w-content-HcbjESWCwl" className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
          {badge && (
          <Badge data-animate="badge-HcbjESWCwl" variant="secondary">{badge}</Badge>
)}
          <h1 data-animate="headline-HcbjESWCwl" className="text-foreground font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] md:leading-[1.05]">See why your LLM agent took <span className="text-primary">9 seconds.</span></h1>
          <p data-animate="subheadline-HcbjESWCwl" className="max-w-2xl text-muted-foreground text-lg sm:text-xl md:text-2xl">KestrelTrace records every prompt, tool call, retry, and token spike inside one timeline with under 2ms overhead.</p>
          <div data-animate="w-buttonGroup-HcbjESWCwl" className="flex flex-wrap justify-center gap-4 pt-4">
            <Button data-animate="ctaButton-HcbjESWCwl" variant={ctaButton?.variant as any} size={ctaButton?.size as any} asChild={!!ctaButton?.href}>{ctaButton?.href ? <a href={ctaButton.href} {...resolveLinkTarget(ctaButton.href, ctaButton?.target)}>{ctaButton?.icon && icons[ctaButton.icon] && (() => { const I = icons[ctaButton.icon]; return <I className="w-4 h-4" /> })()}{ctaButton?.label}</a> : <>{ctaButton?.icon && icons[ctaButton.icon] && (() => { const I = icons[ctaButton.icon]; return <I className="w-4 h-4" /> })()}{ctaButton?.label}</>}</Button>
            {secondaryButton && (
            <Button data-animate="secondaryButton-HcbjESWCwl" variant={secondaryButton?.variant as any} size={secondaryButton?.size as any} asChild={!!secondaryButton?.href}>{secondaryButton?.href ? <a href={secondaryButton.href} {...resolveLinkTarget(secondaryButton.href, secondaryButton?.target)}>{secondaryButton?.icon && icons[secondaryButton.icon] && (() => { const I = icons[secondaryButton.icon]; return <I className="w-4 h-4" /> })()}{secondaryButton?.label}</a> : <>{secondaryButton?.icon && icons[secondaryButton.icon] && (() => { const I = icons[secondaryButton.icon]; return <I className="w-4 h-4" /> })()}{secondaryButton?.label}</>}</Button>
)}
          </div>
        </div>
      </div>
    </section>
  )
}
