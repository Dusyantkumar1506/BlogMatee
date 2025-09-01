"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="w-full px-4 pt-8 pb-14 flex flex-col items-center "
      style={{ paddingTop: "150px" }}
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
          <span className="block">Turn your ideas into</span>
          <span className="block">
            <span className="text-green-600">SEO-ready blogs</span>
            <br />
            that rank
          </span>
        </h1>
        {/* Value proposition */}
        <p className="md:text-xl text-lg text-slate-700 mb-10">
          Paste your website &rarr; Get trending topics &rarr; Analyze
          competitors &rarr; Write SEO-optimized blogs &rarr; Publish
          everywhere. All in under 10 minutes.
        </p>
        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-5 items-center justify-center">
          <Button className="rounded-full px-8 py-4 bg-green-600 text-white font-semibold text-lg shadow hover:bg-green-700 transition">
            Start Creating Blogs
          </Button>
          <Button
            variant="outline"
            className="rounded-full px-8 py-4 text-lg font-medium border-green-600 border-2 flex items-center gap-2 hover:border-green-700 transition bg-white shadow"
            asChild
          >
            <Link href="#how-it-works">
              <Sparkles className="h-5 w-5 text-green-500" />
              See How It Works
            </Link>
          </Button>
        </div>
        {/* Features list */}
        <div className="flex flex-wrap justify-center gap-6 mt-12">
          <FeatureDot color="bg-green-400" text="Website Analysis" />
          <FeatureDot color="bg-green-500" text="Competitor Research" />
          <FeatureDot color="bg-green-700" text="AI Writing Assistant" />
          <FeatureDot color="bg-green-300" text="SEO Optimization" />
        </div>
      </div>
    </section>
  );
}

// Feature bullet helper
function FeatureDot({ color, text }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`inline-block h-2 w-2 rounded-full ${color}`}></span>
      <span className="text-slate-600 text-sm">{text}</span>
    </div>
  );
}
