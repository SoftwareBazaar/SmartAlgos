import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FlaskConical, MapPin, Timer } from "lucide-react";

const APPLY_MAIL =
  "mailto:desk@smartalgosts.com?subject=Quant%20researcher%20application&body=Name%3A%0ALocation%20%2F%20timezone%3A%0AHours%20available%20per%20week%3A%0APreferred%20start%20date%3A%0A%0ARelevant%20experience%20(backtesting%2C%20idea%20generation%2C%20risk%20models%2C%20Python)%3A%0A%0ALinks%20(GitHub%2C%20papers%2C%20notebooks%2C%20portfolio)%3A%0A%0AOne%20example%20of%20a%20strategy%20or%20risk%20model%20you%20built%20%E2%80%94%20what%20you%20tested%2C%20what%20failed%2C%20and%20what%20you%20would%20do%20next%3A%0A%0ACompensation%20expectation%20for%20delivered%20work%20(optional)%3A%0A";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Quant Researcher (Part-time, Remote) | Smart Algo STS" },
      {
        name: "description",
        content:
          "Hiring a part-time remote quant researcher: backtesting, idea generation, risk models, Python. Performance-based pay.",
      },
      { property: "og:title", content: "Careers — Quant Researcher | Smart Algos" },
      {
        property: "og:description",
        content:
          "Part-time remote quant researcher role: backtesting, risk models, Python. Paid on delivered research quality.",
      },
      { property: "og:url", content: "https://www.smartalgosts.com/careers" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.smartalgosts.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.smartalgosts.com/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://www.smartalgosts.com/careers" }],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto max-w-[760px] px-6 pt-20 md:pt-24 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Careers</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold leading-[1.12] tracking-tight">
          Build research that survives contact with data
        </h1>
        <p className="mt-4 text-base text-muted-foreground leading-relaxed max-w-[62ch]">
          Smart Algos is hiring a part-time remote quant researcher. We want someone who can turn ideas into tested
          notebooks — with clear assumptions, honest failure modes, and risk metrics that matter.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-card/30 px-3 py-1.5">
            <Timer className="h-3.5 w-3.5 text-gold" /> Part-time
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-card/30 px-3 py-1.5">
            <MapPin className="h-3.5 w-3.5 text-gold" /> Remote
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-card/30 px-3 py-1.5">
            <FlaskConical className="h-3.5 w-3.5 text-gold" /> Performance-based pay
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-[760px] px-6 pb-6">
        <article className="rounded-2xl border border-gold/35 bg-gradient-to-br from-gold/10 via-[#0d121c] to-[#0d121c] p-6 md:p-8 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">Open role</p>
              <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold leading-snug">
                Quant researcher
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Contract / freelance · flexible hours · Kenya-friendly timezone preferred but not required
              </p>
            </div>
            <a
              href={APPLY_MAIL}
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-gold/90 transition-colors"
            >
              Apply by email <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            You will help the research desk generate, test, and stress-check systematic ideas — the same standard we
            use in Decision Math: label assumptions, show the math, and do not overclaim.
          </p>
        </article>
      </section>

      <div className="mx-auto max-w-[760px] px-6 pb-20 space-y-12">
        <section className="space-y-4">
          <h2 className="font-display text-xl md:text-2xl font-semibold">What you will do</h2>
          <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            {[
              "Generate tradeable or educational research ideas with a clear economic rationale — not chart folklore.",
              "Design and run backtests: data hygiene, walk-forward / out-of-sample splits, transaction costs, and capacity notes.",
              "Build and critique risk models: drawdown, volatility targeting, factor exposure, concentration, and scenario stress.",
              "Write Python notebooks and short research memos that another researcher can reproduce.",
              "Propose metrics that decide whether an idea graduates, gets revised, or is killed.",
              "Occasionally support Decision Math / quant content with verified figures and transparent calculations.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl md:text-2xl font-semibold">What we expect you already know</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              {
                title: "Backtesting craft",
                body: "Survivorship, look-ahead bias, overfitting, regime breaks, and why a pretty equity curve is not a result.",
              },
              {
                title: "Idea generation",
                body: "Hypothesis → test design → falsification. Comfort with cross-sectional and time-series thinking.",
              },
              {
                title: "Risk models & metrics",
                body: "Vol, VaR/ES intuition, drawdowns, Sharpe/Sortino caveats, correlation regimes, position sizing.",
              },
              {
                title: "Python stack",
                body: "pandas, numpy, and reproducible notebooks. Bonus: Polars, statsmodels, scikit-learn, Git.",
              },
            ].map((card) => (
              <article key={card.title} className="rounded-xl border border-border/70 bg-card/25 p-5">
                <h3 className="text-sm font-semibold text-foreground">{card.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{card.body}</p>
              </article>
            ))}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Nice to have: experience with market data APIs, execution realism, Kenya/Africa markets, or prior published
            research. Not required: a CFA charter or a hedge-fund title.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl md:text-2xl font-semibold">How work and pay work</h2>
          <div className="rounded-xl border border-border/70 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["Engagement", "Part-time contract, remote. Typical range 8–20 hours/week depending on pipeline."],
                  ["Payment", "Performance-based — paid for delivered, reviewed work packages (notebook + memo + metrics)."],
                  ["Quality bar", "Clear assumptions, reproducible code, honest limitations. Marketing spin fails review."],
                  ["Tools", "Python notebooks, Git, agreed market data sources. We care about method more than tooling fashion."],
                  ["IP", "Work product for Smart Algos engagements belongs to Smart Algos unless otherwise agreed in writing."],
                  ["Not this role", "Not a licensed advisory seat, not a full-time employee offer, not guaranteed hours."],
                ].map(([label, value]) => (
                  <tr key={label} className="border-b border-border/50 last:border-0">
                    <th className="w-[28%] px-4 py-3 text-left align-top font-semibold text-foreground bg-card/20">
                      {label}
                    </th>
                    <td className="px-4 py-3 text-muted-foreground leading-relaxed">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl md:text-2xl font-semibold">How to apply</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
            <li>
              Email{" "}
              <a href={APPLY_MAIL} className="text-gold hover:underline">
                desk@smartalgosts.com
              </a>{" "}
              with the subject line <strong className="text-foreground">Quant researcher application</strong>.
            </li>
            <li>Include timezone, weekly hours you can commit, and links to GitHub / notebooks / papers.</li>
            <li>
              Attach or link <strong className="text-foreground">one</strong> short example: a backtest or risk study
              you ran — what you tested, what failed, and what you would do next.
            </li>
            <li>We reply to promising applications with a short paid trial task.</li>
          </ol>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={APPLY_MAIL}
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-gold/90 transition-colors"
            >
              Apply by email <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/finance"
              className="inline-flex items-center gap-2 rounded-lg border border-border/70 px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-gold/40 transition-colors"
            >
              See Decision Math
            </Link>
          </div>
        </section>

        <p className="text-xs text-muted-foreground border-t border-border/50 pt-6 leading-relaxed">
          Educational and research work only. Smart Algos Investment Solution Ltd is not a licensed investment adviser.
          This listing is not an offer of employment under Kenyan labour law until a written engagement is signed.
        </p>
      </div>
    </div>
  );
}
