import './globals.css'
import Script from 'next/script'
import type { Metadata } from 'next'


export const metadata: Metadata = {
  title: 'KestrelTrace: OpenTelemetry-Native LLM Agent Tracing',
  description: 'See why your LLM agent took 9 seconds. KestrelTrace records every prompt, tool call, retry, and token spike inside one timeline with under 2ms overhead.',
  alternates: { canonical: 'https://scrolltell.com' },
  openGraph: { type: 'website', siteName: 'KestrelTrace: OpenTelemetry-Native LLM Agent Tracing', title: 'KestrelTrace: OpenTelemetry-Native LLM Agent Tracing', description: 'See why your LLM agent took 9 seconds. KestrelTrace records every prompt, tool call, retry, and token spike inside one timeline with under 2ms overhead.', url: 'https://scrolltell.com', images: [{ url: '/assets/5b11a7eb.webp', width: 1024, height: 1024 }] },
  twitter: { card: 'summary_large_image', title: 'KestrelTrace: OpenTelemetry-Native LLM Agent Tracing', description: 'See why your LLM agent took 9 seconds. KestrelTrace records every prompt, tool call, retry, and token spike inside one timeline with under 2ms overhead.', images: ['/assets/5b11a7eb.webp'] },
}

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "(function() {\n  var mode = localStorage.getItem('theme');\n  if (mode === 'dark' || (!mode && true)) {\n    document.documentElement.classList.add('dark');\n  }\n})()" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: "(function(){var h=[\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap\"];for(var i=0;i<h.length;i++){var l=document.createElement('link');l.rel='stylesheet';l.media='print';l.onload=function(){this.media='all'};l.href=h[i];document.head.appendChild(l);}})()" }} />
        <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" /></noscript>
        <link rel="icon" href="/assets/e9546c45.svg" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"KestrelTrace: OpenTelemetry-Native LLM Agent Tracing\",\"url\":\"https://scrolltell.com\",\"image\":\"/assets/5b11a7eb.webp\"}" }} />
      </head>
      <body className="bg-background text-foreground font-sans antialiased">
        {/* dark-mode blocking + scroll-lock boot run at HTML parse from <head> (see above) */}
        <div id="reading-progress" className="fixed top-0 left-0 z-[9999] h-[3px] w-0 bg-primary" aria-hidden="true" />
        <Script id="reading-progress-js" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: "(function(){var b=document.getElementById('reading-progress');if(!b)return;function u(){var e=document.documentElement,m=e.scrollHeight-e.clientHeight,y=e.scrollTop||document.body.scrollTop||0;b.style.width=(m>0?y/m*100:0)+'%';}window.addEventListener('scroll',u,{passive:true});window.addEventListener('resize',u);u();})();" }} />
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
