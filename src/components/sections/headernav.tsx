import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu"
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"
const icons: Record<string, React.ComponentType<{className?: string}>> = {}

function resolveLinkTarget(href?: string, target?: string): { target?: string; rel?: string } {
  if (target === "_self") return {}
  if (target === "_blank") return { target: "_blank", rel: "noopener noreferrer" }
  return /^(?:https?:)?\/\/|^mailto:|^tel:/i.test(href || "") ? { target: "_blank", rel: "noopener noreferrer" } : {}
}

interface HeaderNavProps {
  sectionId?: string
  bgImage?: { src: string; alt: string }
  logo?: { src: string; alt: string }
  textWordmark?: { label: string; href?: string; target?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }
  ctaButton?: { label: string; href?: string; target?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }
  modeToggle?: { label: string; href?: string; target?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }
  navLinks?: Array<{ id?: string; label: string; hasDropdown?: boolean; link?: { label?: string; href?: string; target?: string; className?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }; subLinks?: Array<{ label?: string; href?: string; target?: string; className?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }>; _iconColor?: string; _iconSizeClass?: string; _subZoneClasses?: Record<string, string>; _videoEmbed?: string; [key: string]: unknown }>
  mobileLinks?: Array<{ id?: string; label: string; hasDropdown?: boolean; link?: { label?: string; href?: string; target?: string; className?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }; subLinks?: Array<{ label?: string; href?: string; target?: string; className?: string; variant?: string; size?: string; icon?: string; iconPosition?: string }>; _iconColor?: string; _iconSizeClass?: string; _subZoneClasses?: Record<string, string>; _videoEmbed?: string; [key: string]: unknown }>
}

export function HeaderNav({ sectionId, bgImage, logo, textWordmark, ctaButton, modeToggle, navLinks = [], mobileLinks = [] }: HeaderNavProps) {
  return (
    <section id={sectionId} data-section-id={sectionId} data-animate={sectionId} className="relative z-50 bg-background border-b border-border/40" aria-label="Site navigation" role="banner">
      {bgImage && (
      <div data-animate="bg-image-7ryDLTpVb7" className="bg-gradient-to-br from-muted via-muted/80 to-muted/60 flex flex-col items-center justify-center text-muted-foreground aspect-video border-2 border-dashed border-muted-foreground/20 transition-colors hover:border-muted-foreground/40 absolute inset-0 z-0 w-full h-full object-cover" role="img" aria-label="Image placeholder"><svg className="w-12 h-12 mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg><span className="text-sm font-medium opacity-60">Add image</span></div>
)}
      <div data-animate="w-container-7ryDLTpVb7" className="relative z-10 container mx-auto max-w-7xl flex items-center justify-between py-3 px-4 sm:px-6" role="navigation" aria-label="Main navigation">
        <div data-animate="w-brand-7ryDLTpVb7" className="relative z-[2] flex shrink-0 items-center gap-2">
          {logo && (
          <Image width={1920} height={1080} src="/assets/d3de6bd3.svg" alt="KestrelTrace logo mark" data-animate="logo-7ryDLTpVb7" className="h-7 w-auto object-contain" priority fetchPriority="high" />
)}
          <Button data-animate="textWordmark-7ryDLTpVb7" className="inline-block w-fit h-auto p-0 rounded-none font-[family-name:var(--font-heading,inherit)] text-foreground text-lg font-bold no-underline hover:no-underline leading-none" variant={textWordmark?.variant as any} size={textWordmark?.size as any} asChild={!!textWordmark?.href}>{textWordmark?.href ? <a href={textWordmark.href} {...resolveLinkTarget(textWordmark.href, textWordmark?.target)}>{textWordmark?.icon && icons[textWordmark.icon] && (() => { const I = icons[textWordmark.icon]; return <I className="w-4 h-4" /> })()}{textWordmark?.label}</a> : <>{textWordmark?.icon && icons[textWordmark.icon] && (() => { const I = icons[textWordmark.icon]; return <I className="w-4 h-4" /> })()}{textWordmark?.label}</>}</Button>
        </div>
        <NavigationMenu data-animate="navLinks-7ryDLTpVb7" className="hidden lg:flex items-center gap-1" viewport={false}>
          <NavigationMenuList>
          {(navLinks || []).map((step, i) => {
  const num = i + 1
  const isOdd = num % 2 === 1
  const isLast = i === (navLinks || []).length - 1
  return (
    <NavigationMenuItem key={step.id || i} data-animate={`nav-${step.id}`}>
{step.hasDropdown ? (
<>            <NavigationMenuTrigger data-animate={`nav-${step.id}-label`} className="text-sm shadow-none!">
{step.label}
            </NavigationMenuTrigger>
            <NavigationMenuContent className="gap-1 w-full border-0! shadow-none! bg-background/95!">
              <div data-animate={`nav-${step.id}-subLinks`} className="flex flex-col">
                {step.subLinks?.map((btn: any, j: number) => (
                  <Button key={j} variant={btn.variant || "link"} size={btn.size || "sm"} className="w-full justify-start" asChild={!!btn.href}>
                    {btn.href ? <a href={btn.href} {...resolveLinkTarget(btn.href, btn.target)}>{btn.label}</a> : btn.label}
                  </Button>
                ))}
              </div>
            </NavigationMenuContent></>
) : (
<>            <Button data-animate={`nav-${step.id}-link`} variant={step.link?.variant as any} size={step.link?.size as any || "lg"} aria-label={step.link?.size === 'icon' ? step.link?.label : undefined} className="text-sm" asChild={!!step.link?.href}>
              {step.link?.href ? <a href={step.link?.href} {...resolveLinkTarget(step.link?.href, step.link?.target)}>{step.link?.icon && step.link?.iconPosition !== 'right' && icons[step.link?.icon] && (() => { const IcoL = icons[step.link?.icon]; return <IcoL className="h-4 w-4" /> })()}{step.link?.size !== 'icon' ? step.link?.label : null}{step.link?.icon && step.link?.iconPosition === 'right' && icons[step.link?.icon] && (() => { const IcoR = icons[step.link?.icon]; return <IcoR className="h-4 w-4" /> })()}</a> : <>{step.link?.icon && step.link?.iconPosition !== 'right' && icons[step.link?.icon] && (() => { const IcoL = icons[step.link?.icon]; return <IcoL className="h-4 w-4" /> })()}{step.link?.size !== 'icon' ? step.link?.label : null}{step.link?.icon && step.link?.iconPosition === 'right' && icons[step.link?.icon] && (() => { const IcoR = icons[step.link?.icon]; return <IcoR className="h-4 w-4" /> })()}</>}
            </Button></>
)}
    </NavigationMenuItem>
  )
})}
          </NavigationMenuList>
        </NavigationMenu>
        <div data-animate="w-actions-7ryDLTpVb7" className="flex items-center gap-3 shrink-0">
          <Button data-animate="ctaButton-7ryDLTpVb7" variant={ctaButton?.variant as any} size={ctaButton?.size as any} asChild={!!ctaButton?.href}>{ctaButton?.href ? <a href={ctaButton.href} {...resolveLinkTarget(ctaButton.href, ctaButton?.target)}>{ctaButton?.icon && icons[ctaButton.icon] && (() => { const I = icons[ctaButton.icon]; return <I className="w-4 h-4" /> })()}{ctaButton?.label}</a> : <>{ctaButton?.icon && icons[ctaButton.icon] && (() => { const I = icons[ctaButton.icon]; return <I className="w-4 h-4" /> })()}{ctaButton?.label}</>}</Button>
          <Button data-animate="modeToggle-7ryDLTpVb7" variant={modeToggle?.variant as any || "ghost"} size={modeToggle?.size as any || "icon"} onClick={() => { document.documentElement.classList.toggle('dark');localStorage.setItem('theme',document.documentElement.classList.contains('dark')?'dark':'light') }} aria-label="Toggle dark mode" type="button">
            <svg className="dark:hidden w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            <svg className="hidden dark:block w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          </Button>
        </div>
        <Collapsible className="lg:hidden">
          <CollapsibleTrigger className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
☰
          </CollapsibleTrigger>
          <CollapsibleContent className="mob-nav absolute left-0 right-0 top-full border-b bg-background px-4 py-3 shadow-sm z-50">
            <NavigationMenu data-animate="mobileLinks-7ryDLTpVb7" className="flex-col items-stretch max-w-full w-full [&>div]:w-full [&_ul]:flex-col [&_ul]:items-start [&_ul]:gap-2" viewport={false}>
              <NavigationMenuList>
              {(mobileLinks || []).map((step, i) => {
  const num = i + 1
  const isOdd = num % 2 === 1
  const isLast = i === (mobileLinks || []).length - 1
  return (
    <NavigationMenuItem key={step.id || i} data-animate={`mob-${step.id}`} className="w-full text-left">
{step.hasDropdown ? (
<>                <NavigationMenuTrigger data-animate={`mob-${step.id}-label`} className="w-full justify-between text-2xl shadow-none!">
{step.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="relative gap-1 w-full text-3xl border-0! shadow-none! bg-background/95!">
                  <div data-animate={`mob-${step.id}-subLinks`} className="flex flex-col [&_button]:text-xl [&_a]:text-2xl">
                    {step.subLinks?.map((btn: any, j: number) => (
                      <Button key={j} variant={btn.variant || "link"} size={btn.size || "sm"} className="w-full justify-start" asChild={!!btn.href}>
                        {btn.href ? <a href={btn.href} {...resolveLinkTarget(btn.href, btn.target)}>{btn.label}</a> : btn.label}
                      </Button>
                    ))}
                  </div>
                </NavigationMenuContent></>
) : (
<>                <Button data-animate={`mob-${step.id}-link`} variant={step.link?.variant as any} size={step.link?.size as any || "lg"} aria-label={step.link?.size === 'icon' ? step.link?.label : undefined} className="w-full justify-between text-2xl" asChild={!!step.link?.href}>
                  {step.link?.href ? <a href={step.link?.href} {...resolveLinkTarget(step.link?.href, step.link?.target)}>{step.link?.icon && step.link?.iconPosition !== 'right' && icons[step.link?.icon] && (() => { const IcoL = icons[step.link?.icon]; return <IcoL className="h-4 w-4" /> })()}{step.link?.size !== 'icon' ? step.link?.label : null}{step.link?.icon && step.link?.iconPosition === 'right' && icons[step.link?.icon] && (() => { const IcoR = icons[step.link?.icon]; return <IcoR className="h-4 w-4" /> })()}</a> : <>{step.link?.icon && step.link?.iconPosition !== 'right' && icons[step.link?.icon] && (() => { const IcoL = icons[step.link?.icon]; return <IcoL className="h-4 w-4" /> })()}{step.link?.size !== 'icon' ? step.link?.label : null}{step.link?.icon && step.link?.iconPosition === 'right' && icons[step.link?.icon] && (() => { const IcoR = icons[step.link?.icon]; return <IcoR className="h-4 w-4" /> })()}</>}
                </Button></>
)}
    </NavigationMenuItem>
  )
})}
              </NavigationMenuList>
            </NavigationMenu>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </section>
  )
}
