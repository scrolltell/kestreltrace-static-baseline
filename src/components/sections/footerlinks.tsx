import Image from 'next/image'
import { Button } from "@/components/ui/button"
const icons: Record<string, React.ComponentType<{className?: string}>> = {}

function resolveLinkTarget(href?: string, target?: string): { target?: string; rel?: string } {
  if (target === "_self") return {}
  if (target === "_blank") return { target: "_blank", rel: "noopener noreferrer" }
  return /^(?:https?:)?\/\/|^mailto:|^tel:/i.test(href || "") ? { target: "_blank", rel: "noopener noreferrer" } : {}
}

interface FooterLinksProps {
  sectionId?: string
  bgImage?: { src: string; alt: string }
  logo?: { src: string; alt: string }
  textWordmark?: { label: string; href?: string; target?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }
  body?: string
  columns?: Array<{ id?: string; heading: string; links?: Array<{ label?: string; href?: string; target?: string; className?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }>; _iconColor?: string; _iconSizeClass?: string; _subZoneClasses?: Record<string, string>; _videoEmbed?: string; [key: string]: unknown }>
  socials?: Array<{ id?: string; src: string; alt: string; name?: string; href?: string; hrefTarget?: string; caption?: string; captionHighlight?: Array<string | { text: string; nth: number }>; captionOverlay?: boolean; captionPosition?: string; captionClass?: string; _iconColor?: string; _iconSizeClass?: string; _subZoneClasses?: Record<string, string>; _videoEmbed?: string; [key: string]: unknown }>
}

export function FooterLinks({ sectionId, bgImage, logo, textWordmark, body, columns = [], socials = [] }: FooterLinksProps) {
  return (
    <section id={sectionId} data-section-id={sectionId} data-animate={sectionId} className="relative bg-background w-full pt-20 px-6 flex flex-col items-center justify-end" aria-label="Site footer" role="contentinfo">
      {bgImage && (
      <div data-animate="bg-image-Rsm9fq9Apl" className="bg-gradient-to-br from-muted via-muted/80 to-muted/60 flex flex-col items-center justify-center text-muted-foreground aspect-video border-2 border-dashed border-muted-foreground/20 transition-colors hover:border-muted-foreground/40 absolute inset-0 z-0 w-full h-full object-cover" role="img" aria-label="Image placeholder"><svg className="w-12 h-12 mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg><span className="text-sm font-medium opacity-60">Add image</span></div>
)}
      <div data-animate="w-container-Rsm9fq9Apl" className="relative z-10 container mx-auto w-full">
        <div data-animate="w-grid-Rsm9fq9Apl" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 pb-8">
          <div data-animate="w-brandCol-Rsm9fq9Apl" className="col-span-2 md:col-span-3 lg:col-span-2 flex flex-col gap-3">
            <div data-animate="w-brand-Rsm9fq9Apl" className="relative z-[2] flex shrink-0 items-center gap-2">
              {logo && (
              <Image width={1920} height={1080} src="/assets/d3de6bd3.svg" alt="KestrelTrace logo mark" data-animate="logo-Rsm9fq9Apl" className="h-7 w-auto object-contain" />
)}
              <Button data-animate="textWordmark-Rsm9fq9Apl" className="inline-block w-fit h-auto p-0 rounded-none font-[family-name:var(--font-heading,inherit)] text-foreground text-lg font-bold no-underline hover:no-underline leading-none" variant={textWordmark?.variant as any} size={textWordmark?.size as any} asChild={!!textWordmark?.href}>{textWordmark?.href ? <a href={textWordmark.href} {...resolveLinkTarget(textWordmark.href, textWordmark?.target)}>{textWordmark?.icon && icons[textWordmark.icon] && (() => { const I = icons[textWordmark.icon]; return <I className="w-4 h-4" /> })()}{textWordmark?.label}</a> : <>{textWordmark?.icon && icons[textWordmark.icon] && (() => { const I = icons[textWordmark.icon]; return <I className="w-4 h-4" /> })()}{textWordmark?.label}</>}</Button>
            </div>
            <p data-animate="subheadline-Rsm9fq9Apl" className="max-w-xs text-muted-foreground text-lg">OpenTelemetry-native tracing for LLM agents. Every prompt, tool call, retry, and token spike in one timeline.</p>
          </div>
          <div data-animate="columns-Rsm9fq9Apl" className="col-span-2 md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
            {(columns || []).map((step, i) => {
  const num = i + 1
  const isOdd = num % 2 === 1
  const isLast = i === (columns || []).length - 1
  return (
    <div key={step.id || i} data-animate={`col-${step.id}`} className="flex flex-col gap-2">
              <span data-animate={`col-${step.id}-heading`} className="whitespace-pre-line text-sm font-semibold text-foreground mb-1">{step.heading}</span>
              <div data-animate={`col-${step.id}-links`} className="flex flex-col">
                {step.links?.map((btn: any, j: number) => (
                  <Button key={j} variant={btn.variant || "link"} size={btn.size || "sm"} className={`w-full justify-start${btn.className ? ' ' + btn.className : ''}`} asChild={!!btn.href}>
                    {btn.href ? <a href={btn.href} {...resolveLinkTarget(btn.href, btn.target)}>{btn.label}</a> : btn.label}
                  </Button>
                ))}
              </div>
    </div>
  )
})}
          </div>
        </div>
        <div data-animate="w-bottom-Rsm9fq9Apl" className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-t border-border/30">
          <p data-animate="body-Rsm9fq9Apl" className="whitespace-pre-line text-muted-foreground text-base leading-relaxed">{body}</p>
          <div data-animate="socials-Rsm9fq9Apl" className="flex items-center gap-4">
            {(socials || []).map((step, i) => {
  const num = i + 1
  const isOdd = num % 2 === 1
  const isLast = i === (socials || []).length - 1
  return (
    <div key={step.id || i} data-animate={`soc-${step.id}`} className="transition-all duration-300 opacity-60 hover:opacity-100">
              <div className={step.caption ? 'relative w-full' : 'contents'}>              {step.href ? (<a href={step.href} className="contents" {...resolveLinkTarget(step.href, step.hrefTarget)}>{step.src ? (<Image width={1920} height={1080} data-animate={`soc-${step.id}-image`} src={step.src} alt={step.alt || ''} className="h-5 w-5 object-contain" />) : (<div data-animate={`soc-${step.id}-image`} className="h-5 flex items-center text-muted-foreground text-xs" aria-hidden="true"><span className="text-sm font-medium">{`${step.name}`}</span></div>)}</a>) : (step.src ? (<Image width={1920} height={1080} data-animate={`soc-${step.id}-image`} src={step.src} alt={step.alt || ''} className="h-5 w-5 object-contain" />) : (<div data-animate={`soc-${step.id}-image`} className="h-5 flex items-center text-muted-foreground text-xs" aria-hidden="true"><span className="text-sm font-medium">{`${step.name}`}</span></div>))}
              {step.caption ? <div data-animate={`soc-${step.id}-image-caption`} className={(step.captionOverlay === false ? 'mt-3 text-sm md:text-base text-muted-foreground' : (step.captionPosition === 'top' ? 'absolute inset-x-0 top-0 bg-gradient-to-b from-foreground/70 to-transparent p-4 md:p-5 text-background text-sm md:text-base font-medium' : step.captionPosition === 'center' ? 'absolute inset-0 flex items-center justify-center bg-foreground/60 text-center p-4 md:p-5 text-background text-sm md:text-base font-medium' : 'absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-4 md:p-5 text-background text-sm md:text-base font-medium')) + (step.captionClass ? ' ' + step.captionClass : '')} dangerouslySetInnerHTML={{__html: `${step._hl_caption}`}} /> : null}
              </div>
    </div>
  )
})}
          </div>
        </div>
      </div>
    </section>
  )
}
