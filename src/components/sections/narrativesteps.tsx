import Image from 'next/image'
import { Button } from "@/components/ui/button"

const icons: Record<string, React.ComponentType<{ className?: string }>> = {}

function resolveLinkTarget(href?: string, target?: string): { target?: string; rel?: string } {
  if (target === "_self") return {}
  if (target === "_blank") return { target: "_blank", rel: "noopener noreferrer" }
  return /^(?:https?:)?\/\/|^mailto:|^tel:/i.test(href || "") ? { target: "_blank", rel: "noopener noreferrer" } : {}
}

interface NarrativeStepsProps {
  sectionId?: string
  bgImage?: { src: string; alt: string }
  chapters?: Array<{
    id?: string
    __number?: string
    label: string
    heading: string
    body: string
    imageSrc?: string
    imageAlt?: string
    outroText?: string
    ctaLabel?: {
      label?: string
      href?: string
      target?: string
      className?: string
      variant?: string
      size?: string
      icon?: string
      iconPosition?: string
    }
    href?: string
    hrefTarget?: string
    caption?: string
    captionHighlight?: Array<string | { text: string; nth: number }>
    captionOverlay?: boolean
    captionPosition?: string
    captionClass?: string
    _iconColor?: string
    _iconSizeClass?: string
    _subZoneClasses?: Record<string, string>
    _videoEmbed?: string
    [key: string]: unknown
  }>
}

export function NarrativeSteps({ sectionId, bgImage, chapters = [] }: NarrativeStepsProps) {
  return (
    <section
      id={sectionId}
      data-section-id={sectionId}
      className="flex flex-col items-center justify-center bg-background py-20 md:py-28 px-6 relative w-full"
      aria-label="Narrative chapters"
    >
      {bgImage && (
        <div
          className="bg-gradient-to-br from-muted via-muted/80 to-muted/60 flex flex-col items-center justify-center text-muted-foreground aspect-video border-2 border-dashed border-muted-foreground/20 transition-colors hover:border-muted-foreground/40 absolute inset-0 z-0 w-full h-full object-cover"
          role="img"
          aria-label="Image placeholder"
        >
          <span className="text-sm font-medium opacity-60">Add image</span>
        </div>
      )}

      <div className="container mx-auto max-w-6xl">
        <ol className="flex flex-col gap-20 md:gap-28 list-none p-0 m-0" role="list" aria-label="Narrative chapters">
          {(chapters || []).map((step, i) => {
            const num = i + 1
            const isOdd = num % 2 === 1
            const isLast = i === (chapters || []).length - 1

            return (
              <li
                key={step.id || i}
                className={`relative bg-background flex flex-col items-center gap-8 md:gap-12 lg:gap-24 ${
                  isOdd ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <span
                  className={`whitespace-pre-line absolute -top-6 md:top-1/2 md:-mt-[0.5em] left-0 md:left-auto md:right-auto text-8xl md:text-9xl font-bold text-primary/[0.07] leading-none pointer-events-none select-none z-0 ${
                    isOdd ? "md:left-[-2vw]" : "md:right-[-2vw]"
                  }`}
                  aria-hidden="true"
                >
                  {String(num).padStart(2, '0')}
                </span>

                <div className="flex-1 relative z-10 flex flex-col gap-3 min-w-0">
                  <div className="text-xs tracking-widest uppercase text-primary">{step.label}</div>
                  <h2
                    className="whitespace-pre-line text-3xl md:text-5xl font-semibold text-foreground tracking-tight"
                    aria-label={step.heading}
                  >
                    {step.heading}
                  </h2>
                  <p className="whitespace-pre-line text-base text-muted-foreground leading-relaxed max-w-md">
                    {step.body}
                  </p>
                  <p
                    className={`whitespace-pre-line ${
                      isLast ? "text-lg text-muted-foreground mt-4" : "hidden"
                    }`}
                  >
                    {step.outroText}
                  </p>
                  <Button
                    variant={step.ctaLabel?.variant as any}
                    size={(step.ctaLabel?.size as any) || "lg"}
                    aria-label={step.ctaLabel?.size === 'icon' ? step.ctaLabel?.label : undefined}
                    className={`${isLast ? "w-fit mt-2" : "hidden"}`}
                    asChild={!!step.ctaLabel?.href}
                  >
                    {step.ctaLabel?.href ? (
                      <a
                        href={step.ctaLabel?.href}
                        {...resolveLinkTarget(step.ctaLabel?.href, step.ctaLabel?.target)}
                      >
                        {step.ctaLabel?.icon &&
                          step.ctaLabel?.iconPosition !== 'right' &&
                          icons[step.ctaLabel?.icon] &&
                          (() => {
                            const IcoL = icons[step.ctaLabel?.icon]
                            return <IcoL className="h-4 w-4" />
                          })()}
                        {step.ctaLabel?.size !== 'icon' ? step.ctaLabel?.label : null}
                        {step.ctaLabel?.icon &&
                          step.ctaLabel?.iconPosition === 'right' &&
                          icons[step.ctaLabel?.icon] &&
                          (() => {
                            const IcoR = icons[step.ctaLabel?.icon]
                            return <IcoR className="h-4 w-4" />
                          })()}
                      </a>
                    ) : (
                      <>
                        {step.ctaLabel?.icon &&
                          step.ctaLabel?.iconPosition !== 'right' &&
                          icons[step.ctaLabel?.icon] &&
                          (() => {
                            const IcoL = icons[step.ctaLabel?.icon]
                            return <IcoL className="h-4 w-4" />
                          })()}
                        {step.ctaLabel?.size !== 'icon' ? step.ctaLabel?.label : null}
                        {step.ctaLabel?.icon &&
                          step.ctaLabel?.iconPosition === 'right' &&
                          icons[step.ctaLabel?.icon] &&
                          (() => {
                            const IcoR = icons[step.ctaLabel?.icon]
                            return <IcoR className="h-4 w-4" />
                          })()}
                      </>
                    )}
                  </Button>
                </div>

                <div className="flex-1 w-full">
                  <div className={step.caption ? 'relative w-full' : 'contents'}>
                    {step.href ? (
                      <a
                        href={step.href}
                        className="contents"
                        {...resolveLinkTarget(step.href, step.hrefTarget)}
                      >
                        {step.imageSrc ? (
                          <Image
                            width={1920}
                            height={1080}
                            src={step.imageSrc}
                            alt={step.imageAlt || ''}
                            className="w-full h-auto rounded-xl shadow-[var(--theme-shadow)] object-cover"
                          />
                        ) : (
                          <div
                            className="bg-gradient-to-br from-muted via-muted/80 to-muted/60 flex flex-col items-center justify-center text-muted-foreground aspect-video border-2 border-dashed border-muted-foreground/20 w-full rounded-xl shadow-[var(--theme-shadow)]"
                            role="img"
                            aria-label={step.imageAlt || 'Image placeholder'}
                          >
                            <span className="text-sm font-medium opacity-60">{`Chapter ${num} image`}</span>
                          </div>
                        )}
                      </a>
                    ) : step.imageSrc ? (
                      <Image
                        width={1920}
                        height={1080}
                        src={step.imageSrc}
                        alt={step.imageAlt || ''}
                        className="w-full h-auto rounded-xl shadow-[var(--theme-shadow)] object-cover"
                      />
                    ) : (
                      <div
                        className="bg-gradient-to-br from-muted via-muted/80 to-muted/60 flex flex-col items-center justify-center text-muted-foreground aspect-video border-2 border-dashed border-muted-foreground/20 w-full rounded-xl shadow-[var(--theme-shadow)]"
                        role="img"
                        aria-label={step.imageAlt || 'Image placeholder'}
                      >
                        <span className="text-sm font-medium opacity-60">{`Chapter ${num} image`}</span>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
