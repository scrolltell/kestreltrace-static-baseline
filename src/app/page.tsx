'use client'

import { useRef } from 'react'
import { HeaderNav } from "@/components/sections/headernav"
import { HeroCentered } from "@/components/sections/herocentered"
import { NarrativeSteps } from "@/components/sections/narrativesteps"
import { FeaturesGrid } from "@/components/sections/featuresgrid"
import { CardDeck } from "@/components/sections/carddeck"
import { CTABanner } from "@/components/sections/ctabanner"
import { FooterLinks } from "@/components/sections/footerlinks"

export default function Page() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <>
            <HeaderNav
          sectionId="7ryDLTpVb7"
          logo={{"src":"/assets/d3de6bd3.svg","alt":"KestrelTrace logo mark"}}
          textWordmark={{"label":"KestrelTrace","href":"/","variant":"link","size":"lg"}}
          ctaButton={{"label":"npm i @kestreltrace/sdk","variant":"default","size":"sm"}}
          navLinks={[{"id":"itm-1798094657620-duiw5wyq","order":"1","label":"Walkthrough","hasDropdown":false,"link":{"label":"Walkthrough","href":"#yC7JHzJfyF","variant":"link","size":"sm"},"subLinks":[]},{"id":"itm-1798094657620-lxihiwtb","order":"2","label":"Benchmarks","hasDropdown":false,"link":{"label":"Benchmarks","href":"#JAhuOJsxAd","variant":"link","size":"sm"},"subLinks":[]},{"id":"itm-1798094657620-hhydbi8t","order":"3","label":"Pricing","hasDropdown":false,"link":{"label":"Pricing","href":"#ef8133sjfw","variant":"link","size":"sm"},"subLinks":[]},{"id":"itm-1798094657620-h0ohtplu","order":"4","label":"Install","hasDropdown":false,"link":{"label":"Install","href":"#23fSFtZoFu","variant":"link","size":"sm"},"subLinks":[]}]}
          mobileLinks={[{"id":"itm-1798094657620-1tnxuep7","order":"1","label":"Walkthrough","hasDropdown":false,"link":{"label":"Walkthrough","href":"#yC7JHzJfyF","variant":"link","size":"sm"},"subLinks":[]},{"id":"itm-1798094657620-0ql675p3","order":"2","label":"Benchmarks","hasDropdown":false,"link":{"label":"Benchmarks","href":"#JAhuOJsxAd","variant":"link","size":"sm"},"subLinks":[]},{"id":"itm-1798094657620-aplshu05","order":"3","label":"Pricing","hasDropdown":false,"link":{"label":"Pricing","href":"#ef8133sjfw","variant":"link","size":"sm"},"subLinks":[]},{"id":"itm-1798094657621-itw55elq","order":"4","label":"Install","hasDropdown":false,"link":{"label":"Install","href":"#23fSFtZoFu","variant":"link","size":"sm"},"subLinks":[]}]}
        />
    <div><div><div ref={containerRef} className="relative w-full min-h-screen overflow-x-clip bg-background text-foreground" data-animate="page-container">
      <div className="relative w-full">
        <div className="sticky inset-0 w-full">
          <main id="main-content">
        <HeroCentered
          sectionId="HcbjESWCwl"
          badge="v1.4 · OpenTelemetry-native · Concept Project"
          ctaButton={{"label":"npm i @kestreltrace/sdk","variant":"default","size":"lg"}}
          secondaryButton={{"label":"Inspect live trace","variant":"outline","size":"lg"}}
        />

        <NarrativeSteps
          sectionId="yC7JHzJfyF"
          chapters={[{"id":"itm-1797930086162-2jiit0vo","order":"1","label":"01 · 420ms of 9,170ms (4.6%) · 14,200 tokens","heading":"Prompt Assembly","body":"Spot bloated retrieval chunks and duplicate system instructions before the request leaves your server.","imageSrc":"/assets/f70f66d0.webp","imageAlt":"KestrelTrace 9,170ms trace waterfall highlighting Segment 01 Prompt Assembly at 420ms (4.6%) with 14,200 input tokens and duplicate RAG chunk detection","outroText":"Scroll to inspect the 6,810ms bottleneck","ctaLabel":{"label":"Inspect Span 01","variant":"default","size":"lg"}},{"id":"itm-1797930086162-l1g3cyfo","order":"2","label":"02 · 6,810ms of 9,170ms (74.3%) · 3 retries","heading":"Tool Call Loop","body":"Catch silent schema mismatches and rate-limited API calls that trap agents in repeat loops.","imageSrc":"/assets/f7291cab.webp","imageAlt":"KestrelTrace 9,170ms trace waterfall highlighting Segment 02 Tool Call Loop bottleneck at 6,810ms (74.3%) across 3 retries including HTTP 429 rate limit and schema validation errors","outroText":"Scroll to compare stream and cost diff","ctaLabel":{"label":"Inspect Span 02","variant":"default","size":"lg"}},{"id":"itm-1797930086162-5i7nj02f","order":"3","label":"03 · 1,940ms of 9,170ms (21.1%) · $0.084 / run","heading":"Stream & Cost Diff","body":"Compare latency and token spend against yesterday's commit before merging a prompt change.","imageSrc":"/assets/68344725.webp","imageAlt":"KestrelTrace 9,170ms trace waterfall highlighting Segment 03 Stream and Cost Diff at 1,940ms (21.1%) with $0.084 per run cost breakdown and commit-over-commit regression pass status","outroText":"One agent run, split into the three places time actually disappears.","ctaLabel":{"label":"npm i @kestreltrace/sdk","variant":"default","size":"lg"}}]}
        />

        <FeaturesGrid
          sectionId="JAhuOJsxAd"
          badge="Drop into your stack"
          features={[{"id":"itm-1797930026344-q0npdybx","order":"1","title":"Zero-rewrite middleware","description":"Wrap OpenAI, Anthropic, or Vercel AI SDK clients in three lines without changing your handler code.","icon":"Zap"},{"id":"itm-1797930026345-snsepjdx","order":"2","title":"Local-first CLI","description":"Inspect full JSON traces in your terminal during development before sending a single event to staging.","icon":"Monitor"},{"id":"itm-1797930026345-osylyb3o","order":"3","title":"1.8ms capture & CI gates","description":"1.8ms median capture latency at 10,000 spans/min, plus automated PR gates when p95 latency or cost spikes.","icon":"Search"}]}
        />

        <CardDeck
          sectionId="ef8133sjfw"
          cards={[{"id":"itm-1797930460552-t9hcf5xk","order":"1","icon":"Terminal","name":"Free","price":0,"period":"/mo","features":["Unlimited local CLI traces","100k cloud spans","7-day retention","Terminal JSON inspector"],"highlighted":false,"cta":{"label":"Start tracing free","variant":"outline","size":"default"},"_wrapperClasses":"absolute sm:aspect-[5/7] w-[clamp(220px,22vw,280px)] flex flex-col p-0 focus:outline-none cursor-pointer"},{"id":"itm-1797930460552-en99eh68","order":"2","icon":"Zap","name":"Team","price":49,"period":"/mo","features":["5M cloud spans","GitHub PR cost diffs","90-day retention","CI latency regression gates"],"highlighted":true,"cta":{"label":"Start Team Trial","variant":"default","size":"default"},"_wrapperClasses":"absolute sm:aspect-[5/7] w-[clamp(220px,22vw,280px)] flex flex-col p-0 focus:outline-none cursor-pointer"}]}
        />

        <CTABanner
          sectionId="23fSFtZoFu"
          ctaButton={{"label":"Start tracing free","variant":"default","size":"lg"}}
          secondaryButton={{"label":"Inspect live trace","variant":"outline","size":"lg"}}
        />

        <FooterLinks
          sectionId="Rsm9fq9Apl"
          logo={{"src":"/assets/d3de6bd3.svg","alt":"KestrelTrace logo mark"}}
          textWordmark={{"label":"KestrelTrace","href":"/","variant":"link","size":"lg"}}
          body="Concept Project: Built with ScrollTell to demonstrate scroll-driven product communication."
          columns={[{"id":"itm-1798094605860-ool56sl3","order":"1","heading":"Product","links":[{"label":"Walkthrough","href":"#yC7JHzJfyF","variant":"link","size":"sm","className":"px-0"},{"label":"Benchmarks","href":"#JAhuOJsxAd","variant":"link","size":"sm","className":"px-0"},{"label":"Pricing","href":"#ef8133sjfw","variant":"link","size":"sm","className":"px-0"},{"label":"CLI Init","href":"#23fSFtZoFu","variant":"link","size":"sm","className":"px-0"}]},{"id":"itm-1798094605860-ad3ql2i8","order":"2","heading":"SDKs","links":[{"label":"OpenAI Middleware","href":"#JAhuOJsxAd","variant":"link","size":"sm","className":"px-0"},{"label":"Anthropic Middleware","href":"#JAhuOJsxAd","variant":"link","size":"sm","className":"px-0"},{"label":"Vercel AI SDK","href":"#JAhuOJsxAd","variant":"link","size":"sm","className":"px-0"},{"label":"OpenTelemetry Exporter","href":"#JAhuOJsxAd","variant":"link","size":"sm","className":"px-0"}]},{"id":"itm-1798094605860-8w128stj","order":"3","heading":"Developers","links":[{"label":"Local CLI Inspector","href":"#23fSFtZoFu","variant":"link","size":"sm","className":"px-0"},{"label":"CI Regression Gates","href":"#JAhuOJsxAd","variant":"link","size":"sm","className":"px-0"},{"label":"GitHub PR Cost Diffs","href":"#ef8133sjfw","variant":"link","size":"sm","className":"px-0"},{"label":"Built with ScrollTell","href":"https://scrolltell.com","variant":"link","size":"sm","className":"px-0"}]}]}
          socials={[{"id":"itm-1798094605860-iwmpl1jt","order":"1","src":"/assets/f968454d.svg","alt":"KestrelTrace on X","name":"X","href":"https://x.com/"},{"id":"itm-1798094605860-7jstxtra","order":"2","src":"/assets/120075d5.svg","alt":"KestrelTrace on LinkedIn","name":"IN","href":"https://www.linkedin.com/"},{"id":"itm-1798094605860-6d8phs9c","order":"3","src":"/assets/21b8c3ec.svg","alt":"KestrelTrace on GitHub","name":"GH","href":"https://github.com/"},{"id":"itm-1798094605860-ve92anfb","order":"4","src":"/assets/72e356cc.svg","alt":"KestrelTrace on YouTube","name":"YT","href":"https://www.youtube.com/"}]}
        />
          </main>
        </div>
      </div>
    </div></div></div>
    </>
  )
}
