"use client";

import { useMemo, useState } from "react";

// Options P&L simulator. Prices the option with Black-Scholes (no dividends,
// 4% rate) at entry, then shows profit/loss at expiration and on a chosen day,
// for any stock price. For learning, not for real trade decisions.

const R = 0.04;

function normCdf(x: number) {
  // Abramowitz-Stegun approximation
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp((-x * x) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x > 0 ? 1 - p : p;
}

export function bsPrice(type: "call" | "put", S: number, K: number, days: number, iv: number) {
  if (days <= 0 || iv <= 0) return Math.max(0, type === "call" ? S - K : K - S);
  const T = days / 365;
  const v = iv * Math.sqrt(T);
  const d1 = (Math.log(S / K) + (R + (iv * iv) / 2) * T) / v;
  const d2 = d1 - v;
  return type === "call"
    ? S * normCdf(d1) - K * Math.exp(-R * T) * normCdf(d2)
    : K * Math.exp(-R * T) * normCdf(-d2) - S * normCdf(-d1);
}

const money = (n: number) => {
  const s = Math.abs(n) >= 1000 ? Math.round(Math.abs(n)).toLocaleString("en-US") : Math.abs(n).toFixed(0);
  return `${n < 0 ? "-" : ""}$${s}`;
};

type Preset = { label: string; type: "call" | "put"; side: "buy" | "sell"; S: number; K: number; dte: number; iv: number; ivLater?: number };

const PRESETS: Preset[] = [
  { label: "Buy a call", type: "call", side: "buy", S: 100, K: 105, dte: 30, iv: 40 },
  { label: "Buy a put", type: "put", side: "buy", S: 100, K: 95, dte: 30, iv: 40 },
  { label: "Earnings IV crush", type: "call", side: "buy", S: 100, K: 100, dte: 7, iv: 90, ivLater: 35 },
  { label: "Sell a put", type: "put", side: "sell", S: 100, K: 95, dte: 30, iv: 40 },
];

function Slider({ label, value, min, max, step, onChange, fmt }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; fmt: (n: number) => string }) {
  return (
    <label className="sim-slider">
      <span className="sim-slider-top">
        <span>{label}</span>
        <strong>{fmt(value)}</strong>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export default function OptionsSim() {
  const [type, setType] = useState<"call" | "put">("call");
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [S, setS] = useState(100);
  const [K, setK] = useState(105);
  const [dte, setDte] = useState(30);
  const [iv, setIv] = useState(40);
  const [ivLater, setIvLater] = useState(40);
  const [passed, setPassed] = useState(0);
  const [X, setX] = useState(100);
  const [qty, setQty] = useState(1);

  const apply = (p: Preset) => {
    setType(p.type);
    setSide(p.side);
    setS(p.S);
    setK(p.K);
    setDte(p.dte);
    setIv(p.iv);
    setIvLater(p.ivLater ?? p.iv);
    setPassed(p.ivLater ? 1 : 0);
    setX(p.S);
  };

  const sign = side === "buy" ? 1 : -1;
  const mult = 100 * qty;
  const prem = bsPrice(type, S, K, dte, iv / 100);
  const day = Math.min(passed, dte);
  const left = dte - day;

  const pnlAt = (price: number, daysLeft: number) => (bsPrice(type, price, K, daysLeft, ivLater / 100) - prem) * mult * sign;

  const scenario = pnlAt(X, left);
  const breakeven = type === "call" ? K + prem : K - prem;

  let maxGain: string, maxLoss: string;
  if (side === "buy") {
    maxLoss = money(-prem * mult);
    maxGain = type === "call" ? "Unlimited" : money((K - prem) * mult);
  } else {
    maxGain = money(prem * mult);
    maxLoss = type === "call" ? "Unlimited" : money(-(K - prem) * mult);
  }

  // chart
  const W = 640, H = 300, P = { l: 58, r: 14, t: 14, b: 36 };
  const lo = Math.max(1, Math.round(Math.min(S, K) * 0.7));
  const hi = Math.round(Math.max(S, K) * 1.3);
  const pts = useMemo(() => {
    const n = 120;
    const xs = Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n);
    return {
      xs,
      exp: xs.map((p) => pnlAt(p, 0)),
      now: xs.map((p) => pnlAt(p, left)),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, side, S, K, dte, iv, ivLater, left, qty, lo, hi]);

  const all = [...pts.exp, ...pts.now, 0];
  let yMin = Math.min(...all), yMax = Math.max(...all);
  const pad = (yMax - yMin) * 0.08 || 50;
  yMin -= pad;
  yMax += pad;
  const sx = (p: number) => P.l + ((p - lo) / (hi - lo)) * (W - P.l - P.r);
  const sy = (v: number) => P.t + ((yMax - v) / (yMax - yMin)) * (H - P.t - P.b);
  const path = (ys: number[]) => ys.map((y, i) => `${i ? "L" : "M"}${sx(pts.xs[i]).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
  const yTicks = [yMin + pad, (yMin + yMax) / 2, yMax - pad];

  return (
    <section className="sim" aria-label="Options profit and loss simulator">
      <h2>Try it: options simulator</h2>
      <p className="checks-intro">
        Set up a trade, then move the stock price and the days slider to see what it&apos;s worth. Start with a preset.
      </p>

      <div className="sim-presets">
        {PRESETS.map((p) => (
          <button type="button" key={p.label} className="sim-chip" onClick={() => apply(p)}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="sim-grid">
        <div className="sim-controls">
          <div className="sim-toggles">
            <div className="sim-toggle" role="group" aria-label="Buy or sell">
              {(["buy", "sell"] as const).map((v) => (
                <button key={v} type="button" className={side === v ? "on" : ""} onClick={() => setSide(v)}>
                  {v === "buy" ? "Buy" : "Sell"}
                </button>
              ))}
            </div>
            <div className="sim-toggle" role="group" aria-label="Call or put">
              {(["call", "put"] as const).map((v) => (
                <button key={v} type="button" className={type === v ? "on" : ""} onClick={() => setType(v)}>
                  {v === "call" ? "Call" : "Put"}
                </button>
              ))}
            </div>
          </div>
          <Slider label="Stock price today" value={S} min={20} max={300} step={1} onChange={(n) => { setS(n); setX(n); }} fmt={(n) => `$${n}`} />
          <Slider label="Strike price" value={K} min={20} max={300} step={1} onChange={setK} fmt={(n) => `$${n}`} />
          <Slider label="Days to expiration" value={dte} min={1} max={180} step={1} onChange={(n) => { setDte(n); setPassed((p) => Math.min(p, n)); }} fmt={(n) => `${n} days`} />
          <Slider label="Implied volatility at entry" value={iv} min={5} max={150} step={1} onChange={(n) => { setIv(n); setIvLater(n); }} fmt={(n) => `${n}%`} />
          <Slider label="Contracts" value={qty} min={1} max={10} step={1} onChange={setQty} fmt={(n) => `${n} (${n * 100} shares)`} />
        </div>

        <div className="sim-out">
          <div className="sim-stats">
            <div>
              <span>{side === "buy" ? "You pay" : "You collect"}</span>
              <strong>{money(prem * mult)}</strong>
              <em>${prem.toFixed(2)} per share</em>
            </div>
            <div>
              <span>Breakeven at expiration</span>
              <strong>${breakeven.toFixed(2)}</strong>
            </div>
            <div>
              <span>Max gain</span>
              <strong className="pos">{maxGain}</strong>
            </div>
            <div>
              <span>Max loss</span>
              <strong className="neg">{maxLoss}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="sim-scenario">
        <h3>What if...</h3>
        <Slider label="Stock price later" value={X} min={lo} max={hi} step={1} onChange={setX} fmt={(n) => `$${n}`} />
        <Slider label="Days that have passed" value={day} min={0} max={dte} step={1} onChange={setPassed} fmt={(n) => (n === dte ? `${n} (expiration day)` : `${n} of ${dte}`)} />
        <Slider label="Implied volatility later" value={ivLater} min={5} max={150} step={1} onChange={setIvLater} fmt={(n) => `${n}%`} />
        <p className={`sim-result ${scenario >= 0 ? "pos" : "neg"}`}>
          If the stock is at <strong>${X}</strong> with <strong>{left}</strong> day{left === 1 ? "" : "s"} left, this position is{" "}
          <strong>{scenario >= 0 ? "up" : "down"} {money(Math.abs(scenario))}</strong>
          {side === "buy" ? ` (${((scenario / (prem * mult)) * 100).toFixed(0)}% on what you paid)` : ""}.
        </p>
      </div>

      <svg className="sim-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Profit and loss by stock price">
        {yTicks.map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={sy(v)} y2={sy(v)} className="sim-grid-line" />
            <text x={P.l - 8} y={sy(v) + 4} textAnchor="end" className="sim-axis">
              {money(v)}
            </text>
          </g>
        ))}
        <line x1={P.l} x2={W - P.r} y1={sy(0)} y2={sy(0)} className="sim-zero" />
        <text x={P.l - 8} y={sy(0) + 4} textAnchor="end" className="sim-axis">$0</text>
        {[lo, Math.round((lo + hi) / 2), hi].map((p) => (
          <text key={p} x={sx(p)} y={H - 12} textAnchor="middle" className="sim-axis">
            ${p}
          </text>
        ))}
        <line x1={sx(K)} x2={sx(K)} y1={P.t} y2={H - P.b} className="sim-strike" />
        <text x={sx(K) + 4} y={P.t + 12} className="sim-axis">strike</text>
        <path d={path(pts.exp)} className="sim-line-exp" />
        {left > 0 ? <path d={path(pts.now)} className="sim-line-now" /> : null}
        <circle cx={sx(X)} cy={sy(scenario)} r={5} className={scenario >= 0 ? "sim-dot pos" : "sim-dot neg"} />
      </svg>
      <p className="sim-legend">
        <span className="exp">At expiration</span>
        {left > 0 ? <span className="now">With {left} days left</span> : null}
        <span>Dot is your &quot;what if&quot;</span>
      </p>
      <p className="sim-note">
        Prices are estimated with the Black-Scholes model. Real option prices also depend on the bid-ask spread, dividends, and
        what other traders will pay, so treat these as close, not exact.
      </p>
    </section>
  );
}
