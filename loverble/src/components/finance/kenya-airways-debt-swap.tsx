import type { ReactNode } from "react";
import { AdSlot } from "@/components/finance/ad-slot";
import { Link } from "@tanstack/react-router";

function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="font-display text-xl md:text-2xl font-semibold text-foreground pt-2 scroll-mt-24">
      {children}
    </h2>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">{children}</p>;
}

function Note({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-lg border border-gold/30 bg-gold/5 px-4 py-3 text-sm text-muted-foreground leading-relaxed">
      {children}
    </aside>
  );
}

function Brief({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-xl border border-border/60 border-l-4 border-l-gold bg-card/30 px-4 py-4 text-sm text-muted-foreground leading-relaxed">
      {children}
    </aside>
  );
}

function TableWrap({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border/60">
      <table className="w-full min-w-[600px] text-sm tabular-nums">
        <caption className="text-left px-4 pt-3 pb-2 text-[13px] font-semibold text-foreground">
          {caption}
        </caption>
        {children}
      </table>
    </div>
  );
}

function Th({ children, right }: { children: ReactNode; right?: boolean }) {
  return (
    <th
      className={`px-4 py-2.5 font-medium text-muted-foreground border-b border-border/60 ${right ? "text-right" : "text-left"}`}
    >
      {children}
    </th>
  );
}

type CellTone = "up" | "down" | "flat" | "pivot";

const TONE: Record<CellTone, string> = {
  up: "text-emerald-400 font-semibold",
  down: "text-rose-400 font-semibold",
  flat: "text-amber-200/90 font-medium",
  pivot: "text-gold font-semibold",
};

function Td({
  children,
  right,
  strong,
  tone,
}: {
  children: ReactNode;
  right?: boolean;
  strong?: boolean;
  tone?: CellTone;
}) {
  return (
    <td
      className={`px-4 py-2.5 border-b border-border/40 align-top ${right ? "text-right" : "text-left"} ${
        tone ? TONE[tone] : strong ? "font-semibold text-foreground" : "text-muted-foreground"
      }`}
    >
      {children}
    </td>
  );
}

function TrDecision({ children }: { children: ReactNode }) {
  return <tr className="bg-gold/10 border-l-2 border-l-gold">{children}</tr>;
}

function Sup({ n, href }: { n: number; href: string }) {
  return (
    <sup>
      <a href={href} className="text-gold hover:underline text-[11px] no-underline">
        [{n}]
      </a>
    </sup>
  );
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
      {children}
    </a>
  );
}

function Formula({ children }: { children: ReactNode }) {
  return (
    <pre className="overflow-x-auto rounded-lg border border-border/60 bg-card/40 px-4 py-3 font-mono text-[13px] md:text-sm text-foreground/90 leading-relaxed">
      {children}
    </pre>
  );
}

export function KenyaAirwaysDebtSwap() {
  return (
    <div className="space-y-8 text-foreground">
      <Brief>
        <p className="font-semibold text-gold mb-2">In brief</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-foreground">Confirmed:</strong> a US$350 million (KSh 45.15 billion) state loan is
            approved, and the government has approved <em>in principle</em> converting about KSh 122 billion of existing
            loans, plus accrued interest, into an “equity-qualifying tradable instrument”
            <Sup n={1} href="#s1" />
            <Sup n={4} href="#s4" />.
          </li>
          <li>
            <strong className="text-foreground">Not confirmed:</strong> the conversion price, the type of instrument, the
            timing, and shareholder and regulator approval. Any dilution figure today is an illustration.
          </li>
          <li>
            <strong className="text-foreground">Key insight:</strong> dilution is not the same as loss. A swap at
            today’s price is value-neutral for existing holders only if the state’s debt is worth its full face value.
            If it is worth less, the strike must be higher to avoid a transfer of value.
          </li>
          <li>
            <strong className="text-foreground">What the swap fixes:</strong> negative equity.{" "}
            <strong className="text-foreground">What it does not fix:</strong> fuel costs, grounded aircraft and the
            cash burn.
          </li>
          <li>
            <strong className="text-foreground">Near-term risk:</strong> a 26 November profit warning says 2026 earnings
            will be at least 25% lower than 2025’s loss-making year
            <Sup n={8} href="#s8" />.
          </li>
        </ul>
      </Brief>

      <section className="space-y-4">
        <H2 id="status">1. What has actually been approved</H2>
        <TableWrap caption="Status of the recapitalization package">
          <thead>
            <tr>
              <Th>Item</Th>
              <Th>Status</Th>
              <Th>Key details</Th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <Td strong>US$350M shareholder loan</Td>
              <Td tone="up">Approved by Cabinet, 9 Oct 2026</Td>
              <Td>
                KSh 45.15B (KQ’s notice cites KSh 45.39B). Up to 10 years, released in tranches under Treasury oversight.
                May convert to equity, subject to approvals
                <Sup n={1} href="#s1" />
                <Sup n={2} href="#s2" />. US$100M received; the rest is expected in Q1 2027
                <Sup n={12} href="#s12" />.
              </Td>
            </tr>
            <tr>
              <Td strong>KSh 122B existing government loans plus accrued interest</Td>
              <Td tone="flat">Approved in principle. Not final.</Td>
              <Td>
                Would convert into an “equity-qualifying tradable instrument”. Final terms undetermined. Needs specific
                shareholder and regulatory approvals
                <Sup n={2} href="#s2" />
                <Sup n={4} href="#s4" />. Government figures put KQ’s debt to the state at KSh 122.9B at end-June 2026
                <Sup n={16} href="#s16" />.
              </Td>
            </tr>
            <tr>
              <Td strong>Strategic investor raise</Td>
              <Td tone="flat">In progress</Td>
              <Td>
                Seabury Group appointed to raise up to US$1.5B of <strong className="text-foreground">equity and debt</strong>
                <Sup n={12} href="#s12" />
                <Sup n={13} href="#s13" />. Reports differ on the information memorandum: January 2027 (Bloomberg) or
                ready on 27 Nov (Reuters). Decision on a partner expected within six months of release. Target is
                mid-2027.
              </Td>
            </tr>
            <tr>
              <Td strong>Ownership today</Td>
              <Td>Reported</Td>
              <Td>
                National Treasury 48.9%. A consortium of Kenyan banks (KQ Lenders Company 2017) is another major holder
                <Sup n={3} href="#s3" />
                <Sup n={20} href="#s20" />.
              </Td>
            </tr>
          </tbody>
        </TableWrap>
        <P>
          One more item to track: Treasury has said it assumed and services KSh 63.1B of Kenya Airways’ guaranteed debt
          and plans to convert it to equity once a strategic partner is in place
          <Sup n={14} href="#s14" />. Public disclosures do not say whether this overlaps with the KSh 122B.
        </P>
      </section>

      <AdSlot />

      <section className="space-y-4">
        <H2 id="start">2. The starting point</H2>
        <TableWrap caption="Kenya Airways, key figures">
          <thead>
            <tr>
              <Th>Measure</Th>
              <Th right>Value</Th>
              <Th>Date or note</Th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <Td>Total assets</Td>
              <Td right>KSh 180.3B</Td>
              <Td>
                30 Jun 2026
                <Sup n={5} href="#s5" />
              </Td>
            </tr>
            <tr>
              <Td>Total liabilities</Td>
              <Td right tone="down">
                KSh 328.2B
              </Td>
              <Td>
                30 Jun 2026
                <Sup n={5} href="#s5" />
              </Td>
            </tr>
            <tr>
              <Td>Total equity</Td>
              <Td right tone="down">
                −KSh 147.9B
              </Td>
              <Td>
                30 Jun 2026. It was −KSh 132.1B at 31 Dec 2025
                <Sup n={6} href="#s6" />.
              </Td>
            </tr>
            <tr>
              <Td>Current liabilities vs current assets</Td>
              <Td right tone="down">
                KSh 140.6B vs 44.0B
              </Td>
              <Td>
                About 3.2 times
                <Sup n={5} href="#s5" />
                <Sup n={7} href="#s7" />
              </Td>
            </tr>
            <tr>
              <Td>H1 2026 net loss</Td>
              <Td right tone="down">
                KSh 16.1B
              </Td>
              <Td>
                Revenue +9% to KSh 81.3B. Finance costs about KSh 12.4B
                <Sup n={6} href="#s6" />
                <Sup n={11} href="#s11" />.
              </Td>
            </tr>
            <tr>
              <Td>FY2025 net loss</Td>
              <Td right tone="down">
                KSh 17.2B
              </Td>
              <Td>
                Against a KSh 5.4B profit in 2024
                <Sup n={9} href="#s9" />
              </Td>
            </tr>
            <tr>
              <Td>Loss per share</Td>
              <Td right tone="down">
                −2.94 (FY2025), −2.75 (H1 2026)
              </Td>
              <Td>
                About −3.60 trailing twelve months (our calculation)
                <Sup n={5} href="#s5" />
                <Sup n={19} href="#s19" />
              </Td>
            </tr>
            <tr>
              <Td>Share price and market value</Td>
              <Td right tone="pivot">
                KSh 5.40, KSh 30.8B
              </Td>
              <Td>
                18 Nov 2026. 5,681,847,794 shares
                <Sup n={18} href="#s18" />
                <Sup n={19} href="#s19" />. Check the latest price before using the math below.
              </Td>
            </tr>
            <tr>
              <Td>Fleet</Td>
              <Td right>11 aircraft grounded</Td>
              <Td>
                Of a reported fleet of about 34. Management targets 30 operating by May 2027
                <Sup n={12} href="#s12" />
                <Sup n={20} href="#s20" />.
              </Td>
            </tr>
          </tbody>
        </TableWrap>
        <P>
          The 26 November profit warning says 2026 earnings will be at least 25% lower than 2025’s
          <Sup n={8} href="#s8" />. Because 2025 was a loss, one outlet reads this as a 2026 loss of at least KSh
          21.5B; the board gave no figure
          <Sup n={11} href="#s11" />. The chairman said fuel costs have risen about 70% while fares rose about 20%
          <Sup n={10} href="#s10" />. In H1, fuel costs were up 32%
          <Sup n={20} href="#s20" />.
        </P>
      </section>

      <section className="space-y-4">
        <H2 id="notfix">3. What the swap does not fix</H2>
        <P>
          The government’s shareholder loans carry just 3% a year, against 18.5% on commercial bank credit to the airline
          <Sup n={15} href="#s15" />. On KSh 122B that is about KSh 3.7B a year (our calculation), and much of it has
          been deferred, not paid. The KSh 8.5B figure sometimes quoted is accrued unpaid interest at a point in time,
          not an annual cost
          <Sup n={15} href="#s15" />. Total finance costs in H1 alone were about KSh 12.4B. So the swap repairs the
          balance sheet but removes only a minor part of the cash cost. The operating problems are fuel, aircraft
          availability and fares.
        </P>
      </section>

      <AdSlot />

      <section className="space-y-4">
        <H2 id="math">4. The dilution math, corrected</H2>
        <P>
          If the KSh 122B converted into ordinary shares at a price{" "}
          <code className="rounded border border-border/50 bg-card/40 px-1.5 py-0.5 font-mono text-[12px]">P</code>, the
          share count and ownership would change as follows:
        </P>
        <Formula>{`New shares = 122,000,000,000 / P
Existing holders’ ownership = 5,681,847,794 / (5,681,847,794 + new shares)`}</Formula>
        <P>
          Ownership shrinks in every case, but that alone does not tell you whether shareholders lose. Debt leaves the
          balance sheet at the same time. A simple value test, using the market value of equity today (KSh 5.40 × 5.68B
          shares = KSh 30.7B):
        </P>
        <Formula>{`Value per share after = (30.7B + R × 122B) / total shares after
R = recovery value: the share of face value the state debt is worth`}</Formula>
        <TableWrap caption="Illustrative strikes at −50%, 0% and +50% of KSh 5.40 (not announced terms)">
          <thead>
            <tr>
              <Th>Strike</Th>
              <Th right>New shares</Th>
              <Th right>Existing holders keep</Th>
              <Th right>Treasury (est.)</Th>
              <Th right>Value / share, R = 100%</Th>
              <Th right>Value / share, R = 50%</Th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <Td>KSh 2.70</Td>
              <Td right>45.19B</Td>
              <Td right tone="down">
                11.2%
              </Td>
              <Td right>94.3%</Td>
              <Td right tone="down">
                KSh 3.00 (−44%)
              </Td>
              <Td right tone="down">
                KSh 1.80 (−67%)
              </Td>
            </tr>
            <TrDecision>
              <Td>
                <strong className="text-gold">KSh 5.40</strong>
              </Td>
              <Td right>22.59B</Td>
              <Td right tone="flat">
                20.1%
              </Td>
              <Td right>89.7%</Td>
              <Td right tone="pivot">
                KSh 5.40 (0%)
              </Td>
              <Td right tone="down">
                KSh 3.24 (−40%)
              </Td>
            </TrDecision>
            <tr>
              <Td>KSh 8.10</Td>
              <Td right>15.06B</Td>
              <Td right tone="up">
                27.4%
              </Td>
              <Td right>86.0%</Td>
              <Td right tone="up">
                KSh 7.36 (+36%)
              </Td>
              <Td right tone="down">
                KSh 4.42 (−18%)
              </Td>
            </tr>
          </tbody>
        </TableWrap>
        <p className="text-xs text-muted-foreground">
          Smart Algos calculation. Treasury estimate assumes all KSh 122B converts into ordinary shares issued to
          Treasury, which holds 48.9% today. It ignores the US$350M loan conversion option, the KSh 63.1B assumed debt
          and any strategic-investor shares, all of which would dilute further.
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground font-mono tracking-wide">
          <span>
            <span className="text-emerald-400">■</span> better for existing holders
          </span>
          <span>
            <span className="text-rose-400">■</span> value transfer / deep dilution
          </span>
          <span>
            <span className="text-gold">■</span> decision pivot (market strike)
          </span>
        </p>
        <P>
          <strong className="text-foreground">The break-even rule.</strong> Existing holders are left whole only when
          the conversion price equals today’s price divided by R. If the state debt is fully worth its face value (R =
          100%), break-even is KSh 5.40. If it is worth 80%, break-even is KSh 6.75; at 60%, KSh 9.00. R is unknowable,
          but there are reasons to think it is below 100%: the loans pay 3%, interest has been repeatedly deferred, and
          the Auditor-General has previously questioned whether about KSh 55B of bailout loans will be recovered
          <Sup n={15} href="#s15" />
          <Sup n={17} href="#s17" />. That makes a strike near market a transfer of value from existing holders to the
          state, and it is why the price, not the dilution percentage, is the number to watch.
        </P>
        <P>
          <strong className="text-foreground">Earnings per share.</strong> Share count matters even if value per share
          is unchanged. Suppose Kenya Airways someday earned KSh 10B, against its last annual profit of KSh 5.4B in
          2024. Earnings per share would be KSh 1.76 on 5.68B shares but KSh 0.35 on 28.27B shares (the KSh 5.40 case).
          This shows the effect of the share count only. It is not a forecast, and 2026 is heading to a loss.
        </P>
      </section>

      <section className="space-y-4">
        <H2 id="control">5. Control, free float and rules to check</H2>
        <P>
          If the whole KSh 122B converted into ordinary shares, the state’s stake would rise from 48.9% to roughly
          86–94%, depending on the price (our estimate above). The public and bank holders would share what remains. We
          have not verified how the following rules would apply, so check them against the company’s circular before
          relying on any conclusion:
        </P>
        <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
          <li>the NSE’s minimum public-float requirement for a listed company</li>
          <li>
            takeover rules, including whether crossing 50% would require a mandatory offer or an exemption from the
            Capital Markets Authority
          </li>
          <li>whether minority shareholders vote at the general meeting and have pre-emption rights</li>
          <li>
            whether the new instrument is ordinary shares, preference shares or another class, and whether it is listed
            and tradable
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <H2 id="dividends">6. Dividends</H2>
        <P>
          Kenya Airways pays none, and with negative equity of KSh 147.9B it cannot pay a dividend from realised profits
          any time soon. Even a successful conversion would first move equity back toward zero. We do not publish a
          dividend timeline.
        </P>
      </section>

      <section className="space-y-4">
        <H2 id="decide">7. A decision checklist</H2>
        <TableWrap caption="What to check, and how to read it">
          <thead>
            <tr>
              <Th>Check</Th>
              <Th>Where it appears</Th>
              <Th>More favourable</Th>
              <Th>Less favourable</Th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <Td strong>Conversion price</Td>
              <Td>Circular and general-meeting notice</Td>
              <Td tone="up">At or above price ÷ R</Td>
              <Td tone="down">Deep discount to market</Td>
            </tr>
            <tr>
              <Td strong>Type of instrument</Td>
              <Td>Circular</Td>
              <Td tone="up">Ordinary shares with equal rights</Td>
              <Td tone="down">A class that ranks ahead</Td>
            </tr>
            <tr>
              <Td strong>Approvals and timing</Td>
              <Td>NSE and CMA notices</Td>
              <Td tone="up">Clear timetable, minority vote</Td>
              <Td tone="down">Delays or unclear terms</Td>
            </tr>
            <tr>
              <Td strong>Strategic investor</Td>
              <Td>Information memorandum, bids</Td>
              <Td tone="up">Fresh equity above swap price</Td>
              <Td tone="down">No credible bidder by mid-2027</Td>
            </tr>
            <tr>
              <Td strong>Cash runway</Td>
              <Td>Remaining US$250M in Q1 2027</Td>
              <Td tone="up">Tranche released on schedule</Td>
              <Td tone="down">Delay or conditions</Td>
            </tr>
            <tr>
              <Td strong>Fleet recovery</Td>
              <Td>Company updates</Td>
              <Td tone="up">30 aircraft operating by May 2027</Td>
              <Td tone="down">Little change from ~23 operating</Td>
            </tr>
            <tr>
              <Td strong>FY2026 results</Td>
              <Td>Early 2027</Td>
              <Td tone="up">Loss smaller than ~KSh 21.5B</Td>
              <Td tone="down">A larger loss</Td>
            </tr>
            <tr>
              <Td strong>Free float and control</Td>
              <Td>Post-swap register</Td>
              <Td tone="up">Float above listing minimums</Td>
              <Td tone="down">State ownership near 90%</Td>
            </tr>
          </tbody>
        </TableWrap>
        <P>
          This framework is for analysis, not a recommendation to buy or sell. The checks matter for different people in
          different ways. A current holder should compare the announced strike with the break-even price. Someone
          considering buying should treat today’s price as reflecting unsettled terms. Both should expect a volatile
          stock: one data vendor shows a 52-week range of KSh 1.56 to KSh 8.92
          <Sup n={19} href="#s19" />.
        </P>
      </section>

      <Note>
        <strong className="text-gold">Educational research only.</strong> This is not personalized investment, tax or
        credit advice, and Smart Algos Investment Solution Ltd is not a licensed investment adviser. Scenarios are
        illustrations using stated assumptions, not forecasts or announced terms. Confirm every figure against Kenya
        Airways’ NSE announcements. See our{" "}
        <Link to="/financial-disclaimer" className="text-gold hover:underline">
          Financial Disclaimer
        </Link>
        .
      </Note>

      <section className="space-y-4">
        <H2 id="method">Method and corrections</H2>
        <P>
          Facts carry a bracketed source. “Our calculation” marks derived figures, with the working shown. Compared with
          an earlier draft, we corrected the following: the swap is approved in principle, not final, and the instrument
          is described as “equity-qualifying”, not necessarily common shares; the equity deficit of KSh 147.9B is a 30
          June figure; the US$350M loan converts only as an option; the Seabury raise is equity and debt; the KSh 8.5B
          is accrued interest, not an annual saving; the “70% jet fuel price” is the chairman’s figure for fuel costs;
          the 87.80% dilution at KSh 3.00 is 87.74%; and unsourced covenant, retained-earnings and legal-section claims
          were removed. Report errors to{" "}
          <a href="mailto:desk@smartalgosts.com" className="text-gold hover:underline">
            desk@smartalgosts.com
          </a>
          .
        </P>
        <P>
          <strong className="text-foreground">Update log:</strong> 1 Dec 2026 — first publication.
        </P>
      </section>

      <section className="space-y-3">
        <H2 id="sources">Sources</H2>
        <ol className="list-decimal pl-5 space-y-2 text-xs md:text-sm text-muted-foreground leading-relaxed">
          <li id="s1">
            <Ext href="https://peopledaily.digital/business/kenya-airways-gets-ksh45b-bailout-as-government-approves-debt-restructuring">
              People Daily: KQ gets Ksh45B bailout (NSE announcement, 9 Oct 2026)
            </Ext>
          </li>
          <li id="s2">
            <Ext href="https://www.pulse.co.ke/story/kenya-airways-issues-cautionary-notice-after-sh45bn-govt-loan-approval-2026101207334826792">
              Pulse: Kenya Airways cautionary notice
            </Ext>
          </li>
          <li id="s3">
            <Ext href="https://kenyanwallstreet.com/kq-gets-another-k-sh-45-3-bn-state-bailout-as-investor-search-drags-on">
              Kenyan Wall Street: KQ gets another state bailout (48.9% state stake)
            </Ext>
          </li>
          <li id="s4">
            <Ext href="https://aviationtoday.in/civilaviation/airlines/kenya-airways-gets-350-million-government-loan-amid-debt-restructuring-plan/">
              Aviation Today: $350 million loan and restructuring plan (terms undetermined)
            </Ext>
          </li>
          <li id="s5">
            <Ext href="https://africanfinancials.com/document/tz-ka-2026-ir-hy/">
              Kenya Airways HY2026 interim report (balance sheet, loss per share)
            </Ext>
          </li>
          <li id="s6">
            <Ext href="https://kenyanwallstreet.com/kenya-airways-h1-2026">
              Kenyan Wall Street: KQ H1 loss widens to KSh 16.1B
            </Ext>
          </li>
          <li id="s7">
            <Ext href="https://techtrendske.co.ke/2026/08/26/kenya-airways-h1-2026-results/">
              TechTrendsKE: Kenya Airways H1 2026 results
            </Ext>
          </li>
          <li id="s8">
            <Ext href="https://www.standardmedia.co.ke/business/article/2001563208/kq-sounds-2026-profit-warning-on-rising-fuel-costs-parts-shortages">
              The Standard: KQ sounds 2026 profit warning
            </Ext>
          </li>
          <li id="s9">
            <Ext href="https://www.the-star.co.ke/news/2026-11-27-kenya-airways-issues-fresh-profit-warning-expects-earnings-to-fall-by-25pc">
              The Star: Kenya Airways issues fresh profit warning
            </Ext>
          </li>
          <li id="s10">
            <Ext href="https://qncnews.com/2026/11/27/kenya-airways-warns-2026-earnings-will-fall-at-least-25-per-cent-as-fuel-costs-and-parts-shortages-bite/">
              QNC News: fuel costs up about 70%, fares about 20%
            </Ext>
          </li>
          <li id="s11">
            <Ext href="https://streamlinefeed.co.ke/news/kenya-airways-projects-at-least-25-earnings-drop-for-2026">
              Streamlinefeed: implied 2026 loss above KSh 21.5B
            </Ext>
          </li>
          <li id="s12">
            <Ext href="https://www.pulse.co.ke/story/kenya-airways-hires-seabury-group-to-seek-dollar15-billion-and-strategic-investor-2026112714560308170">
              Pulse: Kenya Airways hires Seabury Group
            </Ext>
          </li>
          <li id="s13">
            <Ext href="https://nairametrics.com/2026/11/28/kenya-airways-targets-1-5-billion-strategic-investment-by-mid-2027/">
              Nairametrics (Reuters interview): $1.5 billion by mid-2027
            </Ext>
          </li>
          <li id="s14">
            <Ext href="https://www.ch-aviation.com/news/163760">
              ch-aviation: Treasury and the KSh 63.1B assumed debt
            </Ext>
          </li>
          <li id="s15">
            <Ext href="https://www.businessdailyafrica.com/bd/corporate/companies/kq-defaults-on-sh8-5bn-interest-as-state-debt-rises-5474608">
              Business Daily: KQ defaults on Sh8.5bn interest (3% state loan rate)
            </Ext>
          </li>
          <li id="s16">
            <Ext href="https://nation.africa/kenya/business/kenya-railways-kenya-airways-top-five-state-agencies-that-owe-sh880-75-billion-5658762">
              Nation: state agencies’ loan arrears, Kenya Airways Sh122.9B
            </Ext>
          </li>
          <li id="s17">
            <Ext href="https://www.businessdailyafrica.com/bd/economy/why-auditor-doubts-state-will-recoup-sh55bn-kq-loan-4954146">
              Business Daily: Auditor-General doubts recovery of KQ loans
            </Ext>
          </li>
          <li id="s18">
            <Ext href="https://www.financialafrik.com/societe/kenya-airways/">
              Financial Afrik: KQ share price, 18 Nov 2026
            </Ext>
          </li>
          <li id="s19">
            <Ext href="https://stockanalysis.com/quote/nase/KQ">
              StockAnalysis: KQ statistics (shares, EPS, 52-week range)
            </Ext>
          </li>
          <li id="s20">
            <Ext href="https://www.africanleadershipmagazine.co.uk/kenya-airways-1-5-billion-gambit-can-a-strategic-investor-rescue-the-airline/">
              African Leadership Magazine: Kenya Airways’ $1.5 billion gambit
            </Ext>
          </li>
        </ol>
      </section>
    </div>
  );
}
