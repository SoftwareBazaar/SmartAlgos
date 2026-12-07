import { useState, useEffect, useCallback, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Lock, Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";

const GATE_KEY = "algosmart_gate_email";

/* ── tiny helpers ───────────────────────────────────────────────────────── */
function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="font-display text-xl md:text-2xl font-semibold text-foreground pt-2 scroll-mt-24">
      {children}
    </h2>
  );
}
function H3({ children }: { children: ReactNode }) {
  return <h3 className="font-display text-lg font-semibold text-foreground pt-1 scroll-mt-24">{children}</h3>;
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
function Warn({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-lg border-l-4 border-amber-500/60 bg-amber-500/5 px-4 py-3 text-sm text-muted-foreground leading-relaxed">
      {children}
    </aside>
  );
}
function TW({
  children,
  caption,
  minW = "min-w-[560px]",
}: {
  children: ReactNode;
  caption?: string;
  minW?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gold/25 bg-card/20 shadow-[inset_0_1px_0_0_rgb(245_158_11_/_0.08)]">
      <table className={`w-full text-sm ${minW}`}>
        {caption ? (
          <caption className="text-left px-4 pt-3 pb-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-gold">
            {caption}
          </caption>
        ) : null}
        {children}
      </table>
    </div>
  );
}

type CellTone = "up" | "down" | "flat" | "pivot";
const TONE: Record<CellTone, string> = {
  up: "text-emerald-400 font-semibold",
  down: "text-rose-400 font-semibold",
  flat: "text-amber-200/90 font-medium",
  pivot: "text-gold font-semibold",
};

function Th({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <th
      className={`px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-gold/90 bg-gold/[0.07] border-b border-gold/30 text-left ${className}`}
    >
      {children}
    </th>
  );
}
function Thn({ children }: { children: ReactNode }) {
  return <Th className="text-right tabular-nums">{children}</Th>;
}
function Td({
  children,
  className = "",
  tone,
  strong,
}: {
  children: ReactNode;
  className?: string;
  tone?: CellTone;
  strong?: boolean;
}) {
  return (
    <td
      className={`px-3.5 py-2.5 text-sm border-b border-border/35 align-top ${
        tone ? TONE[tone] : strong ? "font-semibold text-foreground" : "text-muted-foreground"
      } ${className}`}
    >
      {children}
    </td>
  );
}
function Tdn({ children, tone, strong }: { children: ReactNode; tone?: CellTone; strong?: boolean }) {
  return (
    <Td className="text-right tabular-nums" tone={tone} strong={strong}>
      {children}
    </Td>
  );
}
function Tr({ children, alt }: { children: ReactNode; alt?: boolean }) {
  return <tr className={alt ? "bg-gold/[0.03]" : "bg-transparent hover:bg-gold/[0.04]"}>{children}</tr>;
}
function Formula({ children }: { children: ReactNode }) {
  return (
    <pre className="rounded-xl border border-gold/25 bg-gold/[0.04] p-4 text-sm font-mono text-foreground/90 overflow-x-auto whitespace-pre-wrap leading-relaxed">
      {children}
    </pre>
  );
}
function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-card/40 px-1.5 py-0.5 text-[0.9em]">{children}</code>;
}

/* ── email gate ─────────────────────────────────────────────────────────── */
function EmailGate({ onUnlock }: { onUnlock: () => void }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Enter a valid email address");
      return;
    }
    setLoading(true);
    try {
      localStorage.setItem(GATE_KEY, email.trim().toLowerCase());
    } catch { /* ignore */ }
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), source: "finance_gate_wsa_etf" }),
      }).catch(() => null);
    } finally {
      setLoading(false);
      onUnlock();
      toast.success("Unlocked — enjoy the full note.");
    }
  };

  return (
    <div className="relative my-10">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-background via-background/95 to-transparent pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-md rounded-2xl border border-gold/40 bg-card/60 backdrop-blur-md p-8 text-center space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 border border-gold/30">
          <Lock className="h-5 w-5 text-gold" />
        </div>
        <h3 className="font-display text-xl font-semibold text-foreground">Enter your email to view the full post</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We publish new Decision Math notes every week — no product spam.
        </p>
        <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full rounded-lg border border-border bg-background pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:border-gold/60"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-gold/90 disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Unlock post
          </button>
        </form>
      </div>
    </div>
  );
}

/* ── calculator ─────────────────────────────────────────────────────────── */
function ticket(amount: number, comm: number, minFee: number) {
  return amount > 0 ? Math.max(amount * comm, minFee) : 0;
}

function Calculator() {
  const [lump, setLump] = useState(10000);
  const [pmt, setPmt] = useState(0);
  const [yrs, setYrs] = useState(5);
  const [gross, setGross] = useState(12);
  const [n, setN] = useState(5);
  const [comm, setComm] = useState(2.1);
  const [minfee, setMinfee] = useState(0);
  const [ter, setTer] = useState(1.25);
  const [wht, setWht] = useState(0.35);
  const [style, setStyle] = useState<"all" | "one">("all");
  const [result, setResult] = useState<string>("");

  const run = useCallback(() => {
    const c = comm / 100, t = ter / 100, w = wht / 100, g = gross / 100;
    const ns = Math.max(1, Math.round(n)), months = Math.round(yrs * 12);
    const rEtf = Math.pow(1 + g - t - w, 1 / 12) - 1;
    const rDiy = Math.pow(1 + g - w, 1 / 12) - 1;

    function diyEntry(amount: number, oneStock: boolean) {
      if (amount <= 0) return 0;
      return oneStock ? ticket(amount, c, minfee) : ns * ticket(amount / ns, c, minfee);
    }

    let etf = 0, diy = 0, etfIn = 0, diyIn = 0;
    function add(amount: number, oneStock: boolean) {
      const ec = ticket(amount, c, minfee), dc = diyEntry(amount, oneStock);
      etf += Math.max(amount - ec, 0); diy += Math.max(amount - dc, 0);
      etfIn += ec; diyIn += dc;
    }
    for (let m = 0; m < months; m++) {
      if (m === 0 && lump > 0) add(lump, false);
      if (pmt > 0) add(pmt, style === "one");
      etf *= 1 + rEtf; diy *= 1 + rDiy;
    }
    const etfExit = ticket(etf, c, minfee);
    const diyExit = ns * ticket(diy / ns, c, minfee);
    const etfNet = etf - etfExit, diyNet = diy - diyExit;
    const deposited = lump + pmt * months;
    const diff = etfNet - diyNet;

    let beStr = "";
    if (lump > 0) {
      const save = (ns * ticket(lump / ns, c, minfee) - ticket(lump, c, minfee)) * 2;
      if (save <= 0) beStr = "none — direct shares are cheaper from day one";
      else {
        const be = save / (lump * t);
        const y = Math.floor(be), mo = Math.round((be - y) * 12);
        beStr = `${y} yrs ${mo} mo (ETF cheaper on costs if you hold for less)`;
      }
    }

    const K = (x: number) => "KES " + Math.round(x).toLocaleString("en-KE");
    const badge = Math.abs(diff) < deposited * 0.002 ? "About equal on cost" : diff > 0 ? "ETF ahead over this period" : "Direct shares ahead over this period";

    setResult(
      `<span class="inline-block px-2.5 py-1 rounded-full bg-gold/20 text-gold text-xs font-semibold">${badge}</span>` +
      `<ul class="mt-3 space-y-1 text-sm text-muted-foreground list-disc pl-5">` +
      `<li>Total deposited: <strong class="text-foreground">${K(deposited)}</strong></li>` +
      `<li>ETF after entry + exit: <strong class="text-foreground">${K(etfNet)}</strong> (entry ${K(etfIn)}, exit ${K(etfExit)})</li>` +
      `<li>Direct shares (${ns} stocks): <strong class="text-foreground">${K(diyNet)}</strong> (entry ${K(diyIn)}, exit ${K(diyExit)})</li>` +
      `<li>Difference (ETF − direct): <strong class="text-foreground">${diff >= 0 ? "+" : "−"}${K(Math.abs(diff))}</strong></li>` +
      (beStr ? `<li>Lump-sum break-even: <strong class="text-foreground">${beStr}</strong></li>` : "") +
      `</ul>` +
      `<p class="mt-2 text-xs text-muted-foreground">Assumes same gross return for both; ETF also bears its TER. Excludes stamp duty, bid-ask spread, account fees.</p>`
    );
  }, [lump, pmt, yrs, gross, n, comm, minfee, ter, wht, style]);

  useEffect(() => { run(); }, [run]);

  return (
    <div className="rounded-xl border border-border/60 bg-card/20 p-5 space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-gold">Calculator</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {[
          { label: "Lump sum (KES)", value: lump, set: setLump },
          { label: "Monthly (KES)", value: pmt, set: setPmt },
          { label: "Holding (years)", value: yrs, set: setYrs },
          { label: "Gross return (%)", value: gross, set: setGross },
          { label: "DIY stocks (#)", value: n, set: setN },
          { label: "Trading cost (%)", value: comm, set: setComm },
          { label: "Min fee/trade (KES)", value: minfee, set: setMinfee },
          { label: "ETF TER (%)", value: ter, set: setTer },
          { label: "Div tax drag (%)", value: wht, set: setWht },
        ].map((f) => (
          <label key={f.label} className="block text-xs text-muted-foreground">
            {f.label}
            <input
              type="number"
              value={f.value}
              onChange={(e) => f.set(parseFloat(e.target.value) || 0)}
              className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-gold/60"
            />
          </label>
        ))}
        <label className="block text-xs text-muted-foreground">
          DIY monthly style
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value as "all" | "one")}
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-gold/60"
          >
            <option value="all">All stocks every month</option>
            <option value="one">Rotate one stock/month</option>
          </select>
        </label>
      </div>
      <div className="text-sm" dangerouslySetInnerHTML={{ __html: result }} />
    </div>
  );
}

/* ── main article ───────────────────────────────────────────────────────── */
export function WsaBankingEtf() {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(GATE_KEY)) setUnlocked(true);
    } catch { /* ignore */ }
  }, []);

  return (
    <div className="space-y-6">
      <P>
        The Nairobi Securities Exchange (NSE) lists Kenya's first locally domiciled exchange-traded fund on 7 December
        2026. It packages the NSE Banking Sector Index into a single KES 10 unit. Below is how the 1.25% fee, NSE
        trading costs and tax treatment compare with buying bank shares directly or keeping cash in a money market fund
        (MMF).
      </P>

      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { value: "1.25%", label: "Total expense ratio (cap, per year)" },
          { value: "~2.1%", label: "Typical all-in NSE cost per trade, up to KES 100k" },
          { value: "5%", label: "Resident dividend withholding tax" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border/60 bg-card/25 p-4">
            <p className="text-2xl font-bold text-gold">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <H2 id="tradeoff">The core trade-off</H2>
      <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
        <li><strong className="text-foreground">What it holds:</strong> a free-float market-cap weighted basket of the 12 banks in the NSE Banking Sector Index. The top three (Equity, KCB, Co-op) make up about 49.6% of the fund.</li>
        <li><strong className="text-foreground">What the fee does:</strong> 1.25% of average net assets is deducted from NAV every year. It compounds against you for as long as you hold.</li>
        <li><strong className="text-foreground">What the ETF saves you:</strong> if you would otherwise buy several bank shares, you pay one trade instead of many. That only saves money if your broker charges a minimum fee per trade.</li>
        <li><strong className="text-foreground">Bottom line:</strong> the ETF's clearest edge is convenience and instant diversification across 12 banks, not low cost.</li>
      </ul>

      {/* ── gate: everything below requires email ── */}
      {!unlocked ? (
        <EmailGate onUnlock={() => setUnlocked(true)} />
      ) : (
        <>
          <H2 id="terms">1. Fund terms and index mechanics</H2>
          <Warn>
            <strong>Source note.</strong> Terms below come from the fund page and launch coverage as of 7 Dec 2026.
            Minimum order, creation unit size, rebalancing rules, tracking-error target and the tax treatment of
            distributions were not published in the sources we could access. Confirm them in the Information Memorandum
            before relying on them.
          </Warn>
          <TW caption="Fund terms" minW="min-w-[480px]">
            <thead>
              <tr>
                <Th>Item</Th>
                <Th>Detail</Th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Ticker", "WSAB.E0000"],
                ["Structure", "Open-ended, passively managed CIS, approved by CMA"],
                ["Issuer", "Wall Street Africa"],
                ["Fund manager", "Tradiam Asset Managers Limited"],
                ["Market maker", "Kestrel Capital (East Africa) Limited"],
                ["Custodian", "I&M Bank Limited"],
                ["Trustee", "MTC Trust and Corporate Services Limited"],
                ["Registrar", "CDSC"],
                ["Listing", "7 Dec 2026, NSE Main Investment Market Segment, initial NAV KES 10.00"],
                ["TER", "Capped at 1.25% p.a. of average net assets"],
                ["Distributions", "Semi-annual, subject to distributable income"],
                ["NAV publication", "Every business day before the NSE opens"],
                ["Where to buy", "Licensed stockbrokers, Hisa, Ziidi Trader (M-PESA app)"],
              ].map(([k, v], i) => (
                <Tr key={k} alt={i % 2 === 1}>
                  <Td strong>{k}</Td>
                  <Td className={k === "TER" || k === "Ticker" ? "text-gold font-semibold" : undefined}>{v}</Td>
                </Tr>
              ))}
            </tbody>
          </TW>

          <H3>Constituents and concentration</H3>
          <P>
            The index is uncapped and weighted by free-float market capitalisation. The weights below are approximations
            derived from free-float market caps as at 30 November 2026. The Information Memorandum governs the actual
            weights.
          </P>
          <TW caption="Index constituents · approx. free-float weights">
            <thead>
              <tr>
                <Th>Bank</Th>
                <Th>Ticker</Th>
                <Thn>Free-float cap (KES bn)</Thn>
                <Thn>Approx. weight</Thn>
              </tr>
            </thead>
            <tbody>
              {[
                ["Equity Group Holdings", "EQTY", "351.9", "21.6%", true],
                ["KCB Group", "KCB", "255.0", "15.7%", true],
                ["Co-operative Bank of Kenya", "COOP", "200.9", "12.3%", true],
                ["Absa Bank Kenya", "ABSA", "153.2", "9.4%", false],
                ["NCBA Group", "NCBA", "141.5", "8.7%", false],
                ["I&M Group", "IMH", "137.4", "8.4%", false],
                ["Standard Chartered Bank Kenya", "SCBK", "113.9", "7.0%", false],
                ["Stanbic Holdings", "SBIC", "107.1", "6.6%", false],
                ["BK Group (Rwanda)", "BKG", "54.3", "3.3%", false],
                ["Diamond Trust Bank Kenya", "DTK", "45.1", "2.8%", false],
                ["Family Bank", "FMLY", "43.8", "2.7%", false],
                ["HF Group", "HFCK", "24.5", "1.5%", false],
              ].map(([name, ticker, cap, weight, top], i) => (
                <Tr key={String(ticker)} alt={i % 2 === 1}>
                  <Td strong={Boolean(top)}>{name as string}</Td>
                  <Td className="font-mono text-xs text-gold/80">{ticker as string}</Td>
                  <Tdn>{cap as string}</Tdn>
                  <Tdn tone={top ? "pivot" : undefined} strong={!top}>
                    {weight as string}
                  </Tdn>
                </Tr>
              ))}
            </tbody>
          </TW>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li><strong className="text-foreground">Top 3 (Equity, KCB, Co-op):</strong> about 49.6%.</li>
            <li><strong className="text-foreground">Top 6 (adding Absa, NCBA, I&M):</strong> about 76.1%.</li>
            <li><strong className="text-foreground">Currency:</strong> the fund is priced in shillings, but BK Group earns in Rwandan francs and several other constituents have regional subsidiaries.</li>
            <li><strong className="text-foreground">Correlation:</strong> Kenyan banks move together and share sovereign-debt exposure. Twelve names is less diversification than it sounds.</li>
          </ul>

          <H3>Tax</H3>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li>Dividends paid to Kenyan residents carry a 5% withholding tax. The non-resident rate is 15%.</li>
            <li>MMF interest carries a 15% withholding tax.</li>
            <li>Gains on NSE-listed shares are generally understood to be outside capital gains tax. Confirm with KRA or a tax adviser.</li>
          </ul>

          <H2 id="math">2. The decision math</H2>
          <H3>Trading costs on the NSE</H3>
          <P>
            For trades up to KES 100,000, published costs are 1.76% brokerage plus about 0.34% in levies (NSE 0.12%,
            CMA 0.12%, CDSC 0.08%, plus small guarantee and compensation funds), about 2.1% in total. Stamp duty is
            extra. Above KES 100,000 brokerage is negotiable, up to 1.5%. Ziidi Trader advertises 1.5% plus statutory
            levies. Some brokers may apply a minimum fee per trade.
          </P>

          <H3>Break-even formula</H3>
          <P>Both the buy and the later sale cost money, so both are counted. With <Code>P</Code> split equally over <Code>N</Code> stocks:</P>
          <Formula>{`DIY round trip = 2 × N × max( c × P / N , minFee )
ETF round trip = 2 × max( c × P , minFee )
Annual ETF fee = P × TER
Break-even (years) = (DIY round trip − ETF round trip) ÷ (P × TER)`}</Formula>

          <H3>Case A: no minimum fee (c = 2.1%, N = 5)</H3>
          <TW caption="Break-even · no minimum fee">
            <thead>
              <tr>
                <Thn>Amount (KES)</Thn>
                <Thn>DIY round trip</Thn>
                <Thn>ETF round trip</Thn>
                <Thn>ETF saving</Thn>
                <Thn>ETF fee/yr</Thn>
                <Th>Break-even</Th>
              </tr>
            </thead>
            <tbody>
              {[
                ["5,000", "105", "105", "0", "62", "0 (DIY cheaper from day one)"],
                ["10,000", "210", "210", "0", "125", "0 (DIY cheaper from day one)"],
                ["25,000", "525", "525", "0", "312", "0 (DIY cheaper from day one)"],
                ["50,000", "1,050", "1,050", "0", "625", "0 (DIY cheaper from day one)"],
                ["100,000", "2,100", "2,100", "0", "1,250", "0 (DIY cheaper from day one)"],
              ].map(([a, d, e, s, f, b], i) => (
                <Tr key={a} alt={i % 2 === 1}>
                  <Tdn strong>{a}</Tdn>
                  <Tdn>{d}</Tdn>
                  <Tdn>{e}</Tdn>
                  <Tdn tone="down">{s}</Tdn>
                  <Tdn tone="flat">{f}</Tdn>
                  <Td tone="down">{b}</Td>
                </Tr>
              ))}
            </tbody>
          </TW>
          <P>With no minimum, there is no cost saving from one ticket. The ETF only buys convenience and diversification.</P>

          <H3>Case B: KES 100 minimum fee per trade (c = 2.1%, N = 5)</H3>
          <TW caption="Break-even · KES 100 minimum fee">
            <thead>
              <tr>
                <Thn>Amount (KES)</Thn>
                <Thn>DIY round trip</Thn>
                <Thn>ETF round trip</Thn>
                <Thn>ETF saving</Thn>
                <Thn>ETF fee/yr</Thn>
                <Th>Break-even</Th>
              </tr>
            </thead>
            <tbody>
              {[
                ["5,000", "500", "105", "790", "62", "12.6 yrs", "up"],
                ["10,000", "500", "210", "580", "125", "4.6 yrs", "up"],
                ["25,000", "525", "525", "0", "312", "0 (DIY cheaper from day one)", "down"],
                ["50,000", "1,050", "1,050", "0", "625", "0 (DIY cheaper from day one)", "down"],
                ["100,000", "2,100", "2,100", "0", "1,250", "0 (DIY cheaper from day one)", "down"],
              ].map(([a, d, e, s, f, b, tone], i) => (
                <Tr key={a} alt={i % 2 === 1}>
                  <Tdn strong>{a}</Tdn>
                  <Tdn>{d}</Tdn>
                  <Tdn>{e}</Tdn>
                  <Tdn tone={tone as CellTone}>{s}</Tdn>
                  <Tdn tone="flat">{f}</Tdn>
                  <Td tone={tone as CellTone}>{b}</Td>
                </Tr>
              ))}
            </tbody>
          </TW>
          <P>Even where a minimum exists, the advantage fades by about KES 25,000.</P>

          <H3>ETF vs money market funds</H3>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li><strong className="text-foreground">Yield:</strong> the Serrari average for 27 Kenyan MMFs was 9.23% gross on 1 December 2026, down sharply from the mid-teens. After 15% WHT that is about 7.85%. Quoted MMF yields are already net of management fees.</li>
            <li><strong className="text-foreground">Risk:</strong> an MMF aims to preserve capital. The ETF carries equity risk: bank shares fall as well as rise.</li>
            <li><strong className="text-foreground">Hurdle:</strong> a bank-sector total return below roughly 9–10% a year (before the ETF's 1.25% fee) would leave you behind an MMF.</li>
          </ul>

          <H2 id="projection">3. Projection model: monthly investing</H2>
          <P>
            Net rate = gross return − 1.25% TER − 0.35% dividend tax drag (a 7% yield taxed at 5%). The gross returns
            are illustrations, not forecasts. This table applies a 2.1% entry cost to every monthly purchase, and a
            further 2.1% when you sell the whole position. The last column shows the same deposits in an MMF at the
            7.85% net yield.
          </P>
          <TW caption="Monthly investing projections · after entry and exit costs" minW="min-w-[700px]">
            <thead>
              <tr>
                <Th>Scenario</Th>
                <Thn>Monthly</Thn>
                <Thn>Years</Thn>
                <Thn>Deposited</Thn>
                <Thn>After costs</Thn>
                <Thn>MMF at 7.85%</Thn>
              </tr>
            </thead>
            <tbody>
              {[
                ["Conservative (8%)", "5,000", "5", "300,000", "337,989", "365,654", "down"],
                ["", "5,000", "10", "600,000", "798,893", "899,087", "down"],
                ["", "10,000", "5", "600,000", "675,978", "731,308", "down"],
                ["", "10,000", "10", "1,200,000", "1,597,786", "1,798,174", "down"],
                ["Base (14%)", "5,000", "5", "300,000", "392,536", "365,654", "up"],
                ["", "5,000", "10", "600,000", "1,096,762", "899,087", "up"],
                ["", "10,000", "5", "600,000", "785,073", "731,308", "up"],
                ["", "10,000", "10", "1,200,000", "2,193,523", "1,798,174", "up"],
                ["Bull (18%)", "5,000", "5", "300,000", "433,209", "365,654", "up"],
                ["", "5,000", "10", "600,000", "1,358,893", "899,087", "up"],
                ["", "10,000", "5", "600,000", "866,418", "731,308", "up"],
                ["", "10,000", "10", "1,200,000", "2,717,786", "1,798,174", "up"],
              ].map(([s, m, y, d, a, mmf, tone], i) => (
                <Tr key={i} alt={i % 2 === 1}>
                  <Td strong={Boolean(s)}>{s}</Td>
                  <Tdn>{m}</Tdn>
                  <Tdn>{y}</Tdn>
                  <Tdn>{d}</Tdn>
                  <Tdn tone={tone as CellTone}>{a}</Tdn>
                  <Tdn>{mmf}</Tdn>
                </Tr>
              ))}
            </tbody>
          </TW>
          <P>The conservative case ends up below the MMF in every row. The base and bull cases beat it, but only if bank shares actually deliver 14%+ a year.</P>

          <H2 id="compare">4. Compared with other NSE-accessible funds</H2>
          <TW caption="Fund comparison" minW="min-w-[640px]">
            <thead>
              <tr>
                <Th>Dimension</Th>
                <Th>WSA Banking ETF</Th>
                <Th>Satrix MSCI World</Th>
                <Th>Absa NewGold</Th>
                <Th>Global S&P 500</Th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Exposure", "12 NSE-listed banks", "Global developed-market equities", "Physical gold", "US large caps"],
                ["Currency", "KES (some regional)", "Foreign currencies", "Gold priced in USD", "USD"],
                ["Fee (TER)", "1.25%", "Check factsheet", "Check factsheet", "VOO 0.03%; CSPX 0.07%"],
                ["Role", "Local equity & dividends", "Global diversification", "Inflation/devaluation hedge", "Core global equity"],
              ].map(([d, w, s, g, sp], i) => (
                <Tr key={i} alt={i % 2 === 1}>
                  <Td strong>{d}</Td>
                  <Td tone={d === "Fee (TER)" ? "flat" : "pivot"}>{w}</Td>
                  <Td>{s}</Td>
                  <Td>{g}</Td>
                  <Td>{sp}</Td>
                </Tr>
              ))}
            </tbody>
          </TW>
          <P>A 1.25% fee is high next to global index funds. You pay it for local access, shilling pricing and dividends from banks.</P>

          <H2 id="buy">5. How to buy without overpaying</H2>
          <H3>Step 1: choose a route</H3>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li><strong className="text-foreground">Ziidi Trader:</strong> open the M-PESA app, find Ziidi Trader, register for a CDSC account, then search for WSAB.E0000.</li>
            <li><strong className="text-foreground">Broker apps:</strong> e.g. Hisa or a CMA-licensed stockbroker. Fund the account and search for WSAB.E0000.</li>
            <li>Ask your broker for its commission, any minimum fee and any CDSC account charges before you start.</li>
          </ul>
          <H3>Step 2: understand the market maker</H3>
          <P>
            Kestrel Capital quotes buy and sell prices, and units can be created and redeemed to keep the price near NAV.
            In practice the price can still sit above or below NAV, especially in the first days of trading.
          </P>
          <H3>Step 3: use limit orders</H3>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
            <li>Avoid market orders, especially in the first sessions when the spread may be wide.</li>
            <li>Set a limit price at or near the published NAV, e.g. "Buy 1,000 units at KES 10.00".</li>
            <li>Check the NSE's daily price movement limit for ETFs.</li>
          </ul>

          <H2 id="calc">6. Calculator</H2>
          <P>Enter your own numbers. The calculator compares the ETF with buying bank shares directly over your holding period.</P>
          <Calculator />

          <div className="border-t border-border/50 pt-4 mt-6 text-xs text-muted-foreground leading-relaxed">
            Educational models only. This is not personalised financial, tax or investment advice. Past results do not
            indicate future returns. Projections rely on simplified assumptions, ignore inflation and the bid-ask spread,
            and treat a diversified ETF and a small stock basket as comparable on cost only. Review the official
            Information Memorandum and consult a CMA-licensed adviser before trading.
          </div>
        </>
      )}
    </div>
  );
}
