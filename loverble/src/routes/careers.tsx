import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FlaskConical, MapPin, Timer } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Smart Algos & Financial Systems" },
      {
        name: "description",
        content:
          "Open roles at Smart Algos: part-time remote quant research. Backtesting, risk models, Python — performance-based pay.",
      },
      { property: "og:title", content: "Careers — Smart Algos" },
      {
        property: "og:description",
        content: "Join the research desk. Open role: Quant researcher (part-time, remote).",
      },
      { property: "og:url", content: "https://www.smartalgosts.com/careers" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.smartalgosts.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.smartalgosts.com/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://www.smartalgosts.com/careers" }],
  }),
  component: CareersIndex,
});

function CareersIndex() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto max-w-[900px] px-6 pt-20 md:pt-24 pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Careers</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold leading-[1.12] tracking-tight">
          Build research that survives contact with data
        </h1>
        <p className="mt-4 text-base text-muted-foreground leading-relaxed max-w-[62ch]">
          Smart Algos is hiring a part-time remote quant researcher. We want someone who can turn ideas into tested
          notebooks — with clear assumptions, honest failure modes, and risk metrics that matter.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/30 px-3.5 py-1.5">
            <Timer className="h-3.5 w-3.5 text-gold" /> Part-time
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/30 px-3.5 py-1.5">
            <MapPin className="h-3.5 w-3.5 text-gold" /> Remote
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/30 px-3.5 py-1.5">
            <FlaskConical className="h-3.5 w-3.5 text-gold" /> Performance-based pay
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-[900px] px-6 pb-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold mb-4">Open role</p>
        <Link
          to="/careers/quant-researcher"
          className="group block rounded-2xl border border-gold/35 bg-gradient-to-br from-gold/10 via-[#0d121c] to-[#0d121c] p-6 md:p-8 hover:border-gold/55 transition-colors"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-2xl md:text-3xl font-semibold leading-snug group-hover:text-gold transition-colors">
                Quant researcher
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Backtesting, idea generation, risk models, and Python. Part-time, remote, performance-based pay.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground">
              View role <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>

        <p className="mt-8 text-sm text-muted-foreground leading-relaxed max-w-[62ch]">
          Don’t see a fit? Send a short note and portfolio to{" "}
          <a href="mailto:desk@smartalgosts.com" className="text-gold hover:underline">
            desk@smartalgosts.com
          </a>
          . We keep strong research talent on file.
        </p>
      </section>
    </div>
  );
}
