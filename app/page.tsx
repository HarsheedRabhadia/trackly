import LandingHero from "@/components/landing-hero";
import ImageTabs from "@/components/image-tabs";
import {
  Briefcase,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Zap,
  Users,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-background text-foreground overflow-hidden">
      {/* ANIMATED BACKGROUND GRADIENT ORBS */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
      </div>

      {/* HERO */}
      <LandingHero />

      {/* IMAGE TABS SECTION */}
      <section className="relative py-32 px-4">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="relative z-10">
          <ImageTabs />
        </div>
      </section>

      {/* FEATURES SECTION WITH NEW LAYOUT */}
      <section className="relative py-32 px-4">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="container mx-auto max-w-7xl">
          <div className="mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 mb-6">
              <Sparkles className="h-4 w-4" />
              Powerful Features
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Everything you need to <br />
              <span className="bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent">
                ace your job search
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Purpose-built tools to organize, track, and land your dream job
              with confidence.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Briefcase,
                title: "Organize Applications",
                desc: "Create custom boards and columns to track every opportunity with ease.",
                color: "from-blue-500/10 to-blue-600/5",
                iconColor: "text-blue-500",
                iconBg: "bg-blue-500/10",
              },
              {
                icon: TrendingUp,
                title: "Track Progress",
                desc: "Visual Kanban boards that show exactly where you stand in your search.",
                color: "from-purple-500/10 to-purple-600/5",
                iconColor: "text-purple-500",
                iconBg: "bg-purple-500/10",
              },
              {
                icon: CheckCircle2,
                title: "Stay Focused",
                desc: "Everything in one place so nothing slips through the cracks.",
                color: "from-green-500/10 to-green-600/5",
                iconColor: "text-green-500",
                iconBg: "bg-green-500/10",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`group relative rounded-2xl bg-gradient-to-br ${item.color} backdrop-blur-xl border border-white/10 p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-white/20 hover:-translate-y-2`}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div
                    className={`inline-flex h-14 w-14 items-center justify-center rounded-xl ${item.iconBg} backdrop-blur-md border border-white/10 ${item.iconColor} transition-all duration-300 group-hover:scale-110 group-hover:border-white/20`}
                  >
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="relative py-32 px-4">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="container mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Why choose Trackly?
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Zap, text: "Lightning fast and intuitive interface" },
                  {
                    icon: Users,
                    text: "Join a community of successful job seekers",
                  },
                  {
                    icon: CheckCircle2,
                    text: "Proven to increase interview callbacks",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1 rounded-lg bg-primary/10 p-2">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-lg text-foreground font-medium">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 backdrop-blur-xl border border-white/10 p-8 flex items-center justify-center min-h-96">
              <div className="text-center">
                <div className="text-6xl mb-4">
                  <TrendingUp className="h-16 w-16 mx-auto text-primary" />
                </div>
                <p className="text-muted-foreground">
                  Track all your applications in one beautiful dashboard
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION - ULTRA MODERN */}
      <section className="relative py-32 px-4">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="container mx-auto max-w-5xl">
          <div className="relative rounded-3xl bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 backdrop-blur-2xl border border-white/20 p-12 md:p-20 overflow-hidden group">
            {/* ANIMATED BACKGROUND GRADIENT */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* CONTENT */}
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-white/10 text-primary border border-white/20 mb-6">
                <Sparkles className="h-4 w-4" />
                Get Started Today
              </div>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
                Transform your job search today
              </h2>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Join thousands of job seekers using Trackly to stay organized,
                track progress, and land their dream jobs faster.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-primary to-primary/90 hover:shadow-lg hover:shadow-primary/30 h-13 px-8 font-semibold rounded-lg text-base"
                >
                  <Link href="/sign-up">
                    Start for free <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-13 px-8 font-semibold rounded-lg border-white/30 hover:bg-white/10 text-base"
                >
                  <Link href="/sign-in">Sign in</Link>
                </Button>
              </div>
              <p className="mt-8 text-sm text-muted-foreground font-medium">
                ✨ Free forever. No credit card required.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
