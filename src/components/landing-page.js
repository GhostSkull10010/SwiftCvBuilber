"use client"

import { useState, useRef } from "react"
import { Button } from "./ui/button"
import {
  UserRound,
  ArrowRight,
  Sparkles,
  CloudDownload,
  Eye,
  Star,
  ShieldCheck,
  Wand2,
  Layers,
  Clock3,
  CheckCircle,
} from "lucide-react"
import AuthScreen from "./auth-screen"

const templates = [
  { id: "classic", name: "Classic Glass", img: "/placeholder.svg?height=320&width=560" },
  { id: "europass", name: "Europass", img: "/placeholder.svg?height=320&width=560" },
  { id: "split", name: "Split Pro", img: "/placeholder.svg?height=320&width=560" },
  { id: "banner", name: "Photo Banner", img: "/placeholder.svg?height=320&width=560" },
  { id: "dark", name: "Dark Block", img: "/placeholder.svg?height=320&width=560" },
  { id: "gradient", name: "Modern Gradient", img: "/placeholder.svg?height=320&width=560" },
]

export default function LandingPage() {
  const [showAuth, setShowAuth] = useState(false)
  const featuresRef = useRef(null)
  if (showAuth) return <AuthScreen />

  const scrollToFeatures = () => featuresRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden">
        {/* Modern background shapes and overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none hidden md:block">
          <div
            style={{
              position: "absolute",
              top: "-120px",
              left: "-80px",
              width: "520px",
              height: "320px",
              borderRadius: "120px",
              background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))",
              opacity: 0.13,
              filter: "blur(8px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-100px",
              right: "-120px",
              width: "400px",
              height: "240px",
              borderRadius: "100px",
              background: "linear-gradient(90deg, hsl(var(--secondary)), hsl(var(--accent)))",
              opacity: 0.10,
              filter: "blur(10px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "60%",
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              background: "hsl(var(--accent))",
              opacity: 0.07,
              filter: "blur(6px)",
            }}
          />
        </div>
        <div className="relative bg-gradient-to-r from-primary via-accent to-secondary py-16 px-4 flex flex-col items-center justify-center shadow-md hero-grid">
          {/* Soft overlay for depth */}
          <div className="absolute inset-0 z-0 pointer-events-none" style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 80%)"
          }} />

          {/* Freemium banner */}
          <div className="relative z-10 mb-4">
            <div className="inline-flex items-center gap-2 rounded-full border bg-white/20 dark:bg-zinc-900/40 text-primary-foreground px-4 py-2 backdrop-blur badge-pulse shadow-md">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-semibold">Limited-time Freemium: All templates + Cloud saving free</span>
              <Clock3 className="h-4 w-4" />
            </div>
          </div>



          {/* Logo and Brand Mark */}
          <div className="relative z-10 flex flex-col items-center w-full max-w-4xl mx-auto text-center">
            <div className="bg-white/90 dark:bg-zinc-900/90 rounded-full p-4 shadow-lg mb-4 border-4 border-accent">
              <img src="../Img/LOGO.png " alt="SwiftCV Logo" className="h-12 w-12" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-primary-foreground drop-shadow-lg leading-[1.1]">
              SwiftCV Builder
            </h1>
            <p className="mt-4 text-lg md:text-2xl text-primary-foreground/90 font-medium max-w-2xl mx-auto">
              The fastest, easiest, and most beautiful way to create a professional CV that gets noticed.
            </p>
            <p className="mt-2 text-md text-primary-foreground/80 max-w-xl mx-auto">
              Design, preview, and save your resume in seconds. Choose from stunning templates, save to the cloud, and
              export to PDF with a single click. No signup required to start.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                className="px-8 py-4 text-lg font-bold rounded-full shadow-lg bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground shine"
                onClick={() => setShowAuth(true)}
              >
                Get Started <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                variant="outline"
                className="px-6 py-3 rounded-full bg-white/20 text-primary-foreground hover:brightness-110 hover:scale-105 transition-all"
                onClick={scrollToFeatures}
              >
                Preview Features
              </Button>
            </div>

            {/* Trust row */}
            <div className="mt-6 flex items-center justify-center gap-4 text-primary-foreground/85 text-sm flex-wrap">
              <div className="inline-flex items-center gap-1">
                <Star className="h-4 w-4" />
                <Star className="h-4 w-4" />
                <Star className="h-4 w-4" />
                <Star className="h-4 w-4" />
                <Star className="h-4 w-4" />
                <span className="font-semibold ml-1">Loved by job seekers</span>
              </div>
              <span>•</span>
              <div className="inline-flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" />
                <span>Privacy-first, you control your data</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Feature Highlights */}
      <section ref={featuresRef} className="container mx-auto py-16 px-4 grid gap-10 md:grid-cols-3 animate-in">
        <FeatureCard
          icon={<Sparkles className="h-8 w-8 text-primary" />}
          title="Build in Minutes"
          desc="An intuitive editor with smart defaults. Focus on your story — we handle the layout."
        />
        <FeatureCard
          icon={<Eye className="h-8 w-8 text-accent" />}
          title="Live Preview"
          desc="See changes instantly as you type. Switch templates on the fly without losing content."
        />
        <FeatureCard
          icon={<CloudDownload className="h-8 w-8 text-secondary" />}
          title="Export & Cloud Save"
          desc="One-click PDF export. Save versions in the cloud and access anywhere, anytime."
        />
      </section>

      {/* Template Gallery Strip */}
      <section className="container mx-auto px-4 pb-4">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Templates that impress</h2>
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Wand2 className="h-4 w-4" />
            <span>Freemium: all templates free for a limited time</span>
          </div>
        </div>
        <div className="gallery-scroll">
          {templates.map((t, i) => (
            <article key={t.id} className="gallery-card card-hover-tilt" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="gallery-media">
                <img src={t.img || "/placeholder.svg"} alt={`${t.name} template preview`} />
                <div className="gallery-overlay">
                  <span className="gallery-pill">{t.name}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="container mx-auto py-12 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">How it works</h2>
        <div className="grid gap-8 md:grid-cols-3 animate-in">
          <HowStep
            icon={<Layers className="h-7 w-7 text-primary" />}
            title="1. Add your details"
            desc="Profile, education, experience, projects, skills — add or reorder sections anytime."
          />
          <HowStep
            icon={<Eye className="h-7 w-7 text-accent" />}
            title="2. Preview & customize"
            desc="Pick from multiple templates including Europass-inspired formats. Your content stays intact."
          />
          <HowStep
            icon={<CloudDownload className="h-7 w-7 text-secondary" />}
            title="3. Save & export"
            desc="Save to your account, manage versions, and export a polished PDF instantly."
          />
        </div>
      </section>

      {/* Freemium CTA */}
      <section className="container mx-auto py-10 px-4">
        <div className="rounded-2xl p-6 md:p-8 border elevated spotlight">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5" />
                Limited-time offer
              </div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                Freemium unlock: Access all templates + cloud saving for free
              </h3>
              <ul className="text-sm text-muted-foreground leading-6">
                <li className="inline-flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" /> All templates included (Europass, Split Pro, Photo
                  Banner, and more)
                </li>
                <li className="inline-flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" /> Unlimited edits, versioning, and fast PDF export
                </li>
                <li className="inline-flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" /> Keep your data private — delete anytime
                </li>
              </ul>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="text-3xl font-extrabold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                $0 now
              </div>
              <Button
                className="px-7 py-3 rounded-full bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground shine"
                onClick={() => setShowAuth(true)}
              >
                Claim Freemium
              </Button>
              <p className="text-xs text-muted-foreground">No credit card required</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto py-12 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">What users say</h2>
        <div className="grid gap-8 md:grid-cols-2 animate-in">
          <Testimonial
            name="Ayesha K."
            quote="SwiftCV Builder made my resume look professional and modern. The live preview is a game changer!"
          />
          <Testimonial
            name="Omar S."
            quote="I created and exported my CV in less than 10 minutes. Super easy and beautiful templates!"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-10 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} SwiftCV Builder. Crafted for your career success.
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="rounded-xl bg-card shadow-md p-8 flex flex-col items-center text-center hover:shadow-lg transition-all pop-in">
      <span className="mb-3">{icon}</span>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{desc}</p>
    </div>
  )
}

function HowStep({ icon, title, desc }) {
  return (
    <div className="bg-muted rounded-xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all pop-in">
      <span className="mb-2">{icon}</span>
      <h4 className="font-semibold text-lg mb-1">{title}</h4>
      <p className="text-muted-foreground">{desc}</p>
    </div>
  )
}

function Testimonial({ name, quote }) {
  return (
    <div className="bg-card rounded-xl p-6 shadow-md flex flex-col gap-2 hover:shadow-lg transition-all">
      <div className="flex items-center gap-2">
        <Star className="text-secondary h-5 w-5" />
        <Star className="text-secondary h-5 w-5" />
        <Star className="text-secondary h-5 w-5" />
        <Star className="text-secondary h-5 w-5" />
        <Star className="text-secondary h-5 w-5" />
        <span className="font-bold text-primary">{name}</span>
      </div>
      <p className="text-muted-foreground">“{quote}”</p>
    </div>
  )
}
