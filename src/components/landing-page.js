"use client"

import { useState, useRef } from "react"
import { Button } from "./ui/button"
import {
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
import { LOGO_PATH } from "../constants"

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
    <div className="page-shell">
      {/* Navigation Bar */}
      <nav className="container flex items-center justify-between py-4 px-6 bg-gradient-to-r from-primary via-accent to-secondary shadow-lg rounded-xl mb-6">
        <div className="flex items-center gap-3">
          <img src={LOGO_PATH} alt="SwiftCV Logo" className="h-10 w-10 object-contain" />
          <span className="text-xl font-extrabold text-primary-foreground tracking-tight">SwiftCV Builder</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-primary-foreground font-medium">
          <a href="#features" className="hover:underline">Features</a>
          <a href="#templates" className="hover:underline">Templates</a>
          <a href="#how" className="hover:underline">How it works</a>
          <a href="#testimonials" className="hover:underline">Testimonials</a>
        </div>
        <Button
          className="px-6 py-2 rounded-full font-bold bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground shine"
          onClick={() => setShowAuth(true)}
        >
          Get Started <ArrowRight className="h-5 w-5 ml-2" />
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="brand-hero mb-8">
        <div className="brand-hero__bg">
          <div className="shape shape--pill float-a" />
          <div className="shape shape--blob float-b" />
          <div className="shape shape--ring float-c" />
        </div>
        <div className="brand-hero__content text-center">
          <img src={LOGO_PATH} alt="SwiftCV Logo" className="h-20 w-20 mb-6 mx-auto object-contain" />
          <h1 className="title text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg leading-tight mb-4">
            The fastest, easiest, and most beautiful way to create a professional CV.
          </h1>
          <p className="subtitle text-lg md:text-2xl font-medium mb-6">
            Design, preview, and save your resume in seconds. Choose from stunning templates, save to the cloud, and export to PDF with a single click.
          </p>
          <Button
            className="px-10 py-4 text-xl font-bold rounded-full shadow-lg bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground shine"
            onClick={() => setShowAuth(true)}
          >
            Get Started <ArrowRight className="h-6 w-6 ml-2" />
          </Button>
          <div className="mt-8 flex items-center justify-center gap-6 text-primary-foreground/85 text-base flex-wrap">
            <div className="inline-flex items-center gap-1">
              <Star className="h-5 w-5" />
              <Star className="h-5 w-5" />
              <Star className="h-5 w-5" />
              <Star className="h-5 w-5" />
              <Star className="h-5 w-5" />
              <span className="font-semibold ml-1">Loved by job seekers</span>
            </div>
            <span>•</span>
            <div className="inline-flex items-center gap-1">
              <ShieldCheck className="h-5 w-5" />
              <span>Privacy-first, you control your data</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section id="features" ref={featuresRef} className="container py-16 px-4 grid gap-8 md:grid-cols-3">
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
      <section id="templates" className="container px-4 pb-4">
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
      <section id="how" className="container py-12 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">How it works</h2>
        <div className="grid gap-8 md:grid-cols-3">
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
      <section className="container py-10 px-4">
        <div className="rounded-2xl p-6 md:p-8 border elevated spotlight bg-card shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground bg-muted">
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
      <section id="testimonials" className="container py-12 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">What users say</h2>
        <div className="grid gap-8 md:grid-cols-2">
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
      <footer className="container py-10 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} SwiftCV Builder. Crafted for your career success.
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="rounded-xl bg-card shadow-lg p-8 flex flex-col items-center text-center hover:shadow-xl transition-all pop-in">
      <span className="mb-3">{icon}</span>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{desc}</p>
    </div>
  )
}

function HowStep({ icon, title, desc }) {
  return (
    <div className="bg-muted rounded-xl p-6 flex flex-col items-center text-center shadow-md hover:shadow-lg transition-all pop-in">
      <span className="mb-2">{icon}</span>
      <h4 className="font-semibold text-lg mb-1">{title}</h4>
      <p className="text-muted-foreground">{desc}</p>
    </div>
  )
}

function Testimonial({ name, quote }) {
  return (
    <div className="bg-card rounded-xl p-6 shadow-lg flex flex-col gap-2 hover:shadow-xl transition-all">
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
