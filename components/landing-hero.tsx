"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroBackground from "./hero-background";

export default function LandingHero() {
  return (
    <section className="relative overflow-hidden">
      <HeroBackground />

      <div className="container mx-auto px-4 py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Land your dream job faster
          </h1>

          <p className="mt-6 text-lg text-muted-foreground">
            Stay organized, never miss an opportunity. Track every application
            with our intuitive platform designed for job seekers.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <Button asChild size="lg" className="h-12 px-8">
              <Link href="/sign-up">
                Start for free <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <span className="text-sm text-muted-foreground">
              Free forever • No credit card required • Start in seconds
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
