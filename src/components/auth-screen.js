"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { Separator } from "./ui/separator"
import { ChromeIcon as Google, UserRound, LogIn, UserPlus, Sparkles } from "lucide-react"
import { signInWithGooglePopup, signInWithEmail, signUpWithEmail } from "../firebase"
import { LOGO_PATH } from "../constants"

export default function AuthScreen() {
  const [emailIn, setEmailIn] = useState("")
  const [passIn, setPassIn] = useState("")
  const [emailUp, setEmailUp] = useState("")
  const [passUp, setPassUp] = useState("")
  const [nameUp, setNameUp] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const withBusy = async (fn) => {
    setBusy(true)
    setError("")
    try {
      await fn()
    } catch (e) {
      setError(e?.message || "Auth error")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-[70vh] grid place-items-center bg-background px-4 py-10">
      <div className="auth-hero">
        <div className="shape shape--pill float-a" />
        <div className="shape shape--blob float-b" />
        <div className="shape shape--ring float-c" />
      </div>

      <div className="elevated rounded-2xl border bg-card text-card-foreground shadow-md p-0 w-full max-w-md transition-shadow duration-300 auth-frame pop-in">
        {/* Header */}
        <div className="relative flex flex-col items-center justify-center rounded-t-2xl auth-gradient py-8 px-6">
          <div className="bg-white/90 dark:bg-zinc-900/90 rounded-full p-3 shadow-md mb-2 border-4 border-accent">
            <UserRound className="h-9 w-9 text-primary" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-primary-foreground drop-shadow-sm">SwiftCV</h1>
          <div className="w-16 h-1 rounded-full bg-white/70 mt-2 animate-pulse" />
          <p className="text-sm text-primary-foreground/90 mt-2 text-center font-medium">
            Sign in to save and manage your resumes.
          </p>

          {/* Freemium ribbon */}
          <div className="absolute -bottom-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-3 py-1 text-xs shadow-md ribbon-float">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Freemium: All templates + Cloud save
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-7 pt-10">
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="flex justify-center gap-3 mb-3 bg-muted rounded-2xl shadow-sm tabs-glossy">
              <TabsTrigger
                value="signin"
                className="px-6 py-3 text-base font-bold text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground rounded-xl flex items-center gap-2 transition-colors"
              >
                <LogIn className="h-5 w-5" />
                Sign in
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="px-6 py-3 text-base font-bold text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground rounded-xl flex items-center gap-2 transition-colors"
              >
                <UserPlus className="h-5 w-5" />
                Sign up
              </TabsTrigger>
            </TabsList>

            <Separator className="my-4" />

            {/* Sign In */}
            <TabsContent value="signin">
              <div className="space-y-5 animate-in">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <Input
                    type="email"
                    value={emailIn}
                    onChange={(e) => setEmailIn(e.target.value)}
                    className="mt-1 focus-visible:ring-2 focus-visible:ring-primary"
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Password</label>
                  <Input
                    type="password"
                    value={passIn}
                    onChange={(e) => setPassIn(e.target.value)}
                    className="mt-1 focus-visible:ring-2 focus-visible:ring-primary"
                    autoComplete="current-password"
                  />
                </div>
                <Button
                  className="w-full font-bold py-3 px-6 rounded-xl text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground shine"
                  disabled={busy}
                  onClick={() => withBusy(() => signInWithEmail(emailIn, passIn))}
                >
                  <LogIn className="h-5 w-5" />
                  Continue
                </Button>
                <div className="text-center text-xs text-muted-foreground">or</div>
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2 border-input hover:bg-accent hover:text-accent-foreground rounded-lg bg-transparent"
                  disabled={busy}
                  onClick={() => withBusy(signInWithGooglePopup)}
                >
                  <Google className="h-4 w-4" />
                  Continue with Google
                </Button>
              </div>
            </TabsContent>

            {/* Sign Up */}
            <TabsContent value="signup">
              <div className="space-y-5 animate-in">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Display name</label>
                  <Input
                    value={nameUp}
                    onChange={(e) => setNameUp(e.target.value)}
                    className="mt-1 focus-visible:ring-2 focus-visible:ring-primary"
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <Input
                    type="email"
                    value={emailUp}
                    onChange={(e) => setEmailUp(e.target.value)}
                    className="mt-1 focus-visible:ring-2 focus-visible:ring-primary"
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Password</label>
                  <Input
                    type="password"
                    value={passUp}
                    onChange={(e) => setPassUp(e.target.value)}
                    className="mt-1 focus-visible:ring-2 focus-visible:ring-primary"
                    autoComplete="new-password"
                  />
                </div>
                <Button
                  className="w-full font-bold py-3 px-6 rounded-xl text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground shine"
                  disabled={busy}
                  onClick={() => withBusy(() => signUpWithEmail(emailUp, passUp, nameUp))}
                >
                  <UserPlus className="h-5 w-5" />
                  Create account
                </Button>
                <div className="text-center text-xs text-muted-foreground">or</div>
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2 border-input hover:bg-accent hover:text-accent-foreground rounded-lg bg-transparent"
                  disabled={busy}
                  onClick={() => withBusy(signInWithGooglePopup)}
                >
                  <Google className="h-4 w-4" />
                  Continue with Google
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          {error ? (
            <p className="mt-5 text-sm text-destructive text-center font-semibold bg-destructive/10 rounded-lg py-2">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}
