"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Counter from "@/components/cinematic/Counter";
import TiltCard from "@/components/cinematic/TiltCard";
import {
  placementData,
  batchOutcomes,
  recruiterOffers,
  otherRecruiters,
} from "@/lib/data";

/* Chronological (oldest -> newest) for the trend story. */
const series = [...placementData].sort((a, b) =>
  a.year.localeCompare(b.year),
);

/* Chart colours (defined in globals.css). No red: on a chart it reads as
   "bad". Green / blue / amber stay distinct for colour-blind readers. */
const GREEN = "var(--chart-green)";
const BLUE = "var(--chart-blue)";
const BLUE_SOFT = "var(--chart-blue-soft)";
const AMBER = "var(--chart-amber)";
const REST = "var(--chart-rest)";
const INK = "var(--primary)";
const MUTED = "var(--text-muted)";

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ── Placement index per batch ───────────────────────────── */
const batches = batchOutcomes.map((b) => {
  const counted = b.placed + b.higherStudies + b.entrepreneurs;
  return {
    ...b,
    others: Math.max(0, b.finalYear - counted),
    index: r2((counted / b.finalYear) * 100),
  };
});
// Average of the rounded per-batch values, as the department reports it.
const avgIndex = r2(
  batches.reduce((s, b) => s + b.index, 0) / batches.length,
);

const OUTCOME_KEYS = [
  { key: "placed", label: "Placed", color: GREEN, text: "#fff" },
  { key: "higherStudies", label: "Higher studies", color: BLUE, text: "#fff" },
  { key: "entrepreneurs", label: "Entrepreneurship", color: AMBER, text: "#fff" },
  { key: "others", label: "Others", color: REST, text: INK },
] as const;

/* ── Package trend chart geometry (drawn at real pixel size) ── */
const Y_MAX = 25;
const Y_TICKS = [0, 5, 10, 15, 20, 25];
const PAD = { l: 44, r: 16, t: 34, b: 40 };
const INSET = 30; // keeps the first/last points clear of the axes

function PackageTrendChart({
  tip,
  active,
  onHover,
  onSelect,
}: {
  tip: number;
  active: number;
  onHover: (i: number | null) => void;
  onSelect: (i: number) => void;
}) {
  const reduced = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boxRef, { once: true, margin: "-60px" });
  // Server and first client render use 720; the observer then sets the
  // real width so text is drawn 1:1 instead of being scaled down.
  const [w, setW] = useState(720);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setW(Math.max(280, Math.round(entry.contentRect.width)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const narrow = w < 480;
  const H = narrow ? 280 : 320;
  const innerW = w - PAD.l - PAD.r - INSET * 2;
  const innerH = H - PAD.t - PAD.b;
  const xAt = (i: number) =>
    r2(
      PAD.l +
        INSET +
        (series.length === 1 ? innerW / 2 : (i / (series.length - 1)) * innerW),
    );
  const yAt = (v: number) => r2(PAD.t + (1 - v / Y_MAX) * innerH);
  const baseline = yAt(0);
  const band = (w - PAD.l - PAD.r) / series.length;

  const linePath = (key: "avgLPA" | "maxLPA") =>
    series
      .map((d, i) => `${i === 0 ? "M" : "L"} ${xAt(i)} ${yAt(d[key])}`)
      .join(" ");

  const maxPath = linePath("maxLPA");
  const avgPath = linePath("avgLPA");
  const areaPath = `${maxPath} L ${xAt(series.length - 1)} ${baseline} L ${xAt(0)} ${baseline} Z`;

  const yearLabel = (y: string) =>
    narrow ? y.replace(/^20/, "’").replace("–20", "–") : y;

  return (
    <div ref={boxRef} className="w-full">
      <svg
        width={w}
        height={H}
        viewBox={`0 0 ${w} ${H}`}
        className="block max-w-full"
        role="img"
        aria-label={`Highest and average package by season: ${series
          .map((d) => `${d.year} highest ₹${d.maxLPA} LPA, average ₹${d.avgLPA} LPA`)
          .join("; ")}.`}
      >
        {/* y unit */}
        <text x={PAD.l - 8} y={14} textAnchor="end" fontSize={12} fill={MUTED}>
          ₹ LPA
        </text>

        {/* y gridlines */}
        {Y_TICKS.map((g) => (
          <g key={g}>
            <line
              x1={PAD.l}
              x2={w - PAD.r}
              y1={yAt(g)}
              y2={yAt(g)}
              stroke={g === 0 ? "#c9c3b8" : "#ece7de"}
              strokeWidth={1}
            />
            <text
              x={PAD.l - 8}
              y={yAt(g) + 4}
              textAnchor="end"
              fontSize={12}
              fill={MUTED}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {g}
            </text>
          </g>
        ))}

        {/* active / hover guide */}
        <line
          x1={xAt(tip)}
          x2={xAt(tip)}
          y1={PAD.t - 8}
          y2={baseline}
          stroke="#cfc9be"
          strokeWidth={1}
        />

        {/* area wash under the highest package */}
        <motion.path
          d={areaPath}
          fill={BLUE}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.08 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />

        <motion.path
          d={maxPath}
          fill="none"
          stroke={BLUE}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduced ? 1 : 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
        <motion.path
          d={avgPath}
          fill="none"
          stroke={GREEN}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduced ? 1 : 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.2, ease: "easeInOut" }}
        />

        {series.map((d, i) => {
          const on = tip === i;
          return (
            <g key={d.year}>
              {/* highest: marker + value above */}
              <circle
                cx={xAt(i)}
                cy={yAt(d.maxLPA)}
                r={on ? 6.5 : 5}
                fill={BLUE}
                stroke="#fff"
                strokeWidth={2}
              />
              <text
                x={xAt(i)}
                y={yAt(d.maxLPA) - 13}
                textAnchor="middle"
                fontSize={narrow ? 12 : 13}
                fontWeight={on ? 700 : 600}
                fill={INK}
              >
                {d.maxLPA}
              </text>

              {/* average: marker + value below */}
              <circle
                cx={xAt(i)}
                cy={yAt(d.avgLPA)}
                r={on ? 6.5 : 5}
                fill={GREEN}
                stroke="#fff"
                strokeWidth={2}
              />
              <text
                x={xAt(i)}
                y={yAt(d.avgLPA) + 22}
                textAnchor="middle"
                fontSize={narrow ? 12 : 13}
                fontWeight={on ? 700 : 600}
                fill={INK}
              >
                {d.avgLPA}
              </text>

              {/* x label */}
              <text
                x={xAt(i)}
                y={H - 14}
                textAnchor="middle"
                fontSize={narrow ? 12 : 13}
                fontWeight={active === i ? 700 : 400}
                fill={active === i ? INK : MUTED}
              >
                {yearLabel(d.year)}
              </text>

              {/* hit area: the whole column for this season */}
              <rect
                x={PAD.l + i * band}
                y={0}
                width={band}
                height={H}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => onHover(i)}
                onMouseLeave={() => onHover(null)}
                onClick={() => onSelect(i)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ── Stacked outcome bar for one batch ───────────────────── */
function OutcomeBar({ b, delay }: { b: (typeof batches)[number]; delay: number }) {
  const reduced = useReducedMotion();
  // Observe the (unclipped) row, not the bar: a target hidden by its own
  // clip-path is never reported as intersecting, so it would stay hidden.
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, margin: "-40px" });
  const parts = OUTCOME_KEYS.map((k) => ({ ...k, value: b[k.key] })).filter(
    (p) => p.value > 0,
  );

  return (
    <div ref={rowRef}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <p className="text-base font-semibold text-primary">
          {b.batch} batch
          <span className="block text-sm font-normal text-text-muted sm:ml-2 sm:inline">
            {b.finalYear} final-year students
          </span>
        </p>
        <p className="text-2xl font-bold text-primary whitespace-nowrap">
          {b.index.toFixed(2)}%
        </p>
      </div>

      <motion.div
        className="flex h-8 w-full gap-[2px]"
        role="img"
        aria-label={`${b.batch} batch: ${parts
          .map((p) => `${p.value} ${p.label.toLowerCase()}`)
          .join(", ")} out of ${b.finalYear}; placement index ${b.index}%.`}
        initial={reduced ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={
          inView || reduced ? { clipPath: "inset(0 0% 0 0)" } : undefined
        }
        transition={{ duration: 0.8, delay, ease: [0.21, 0.65, 0.32, 0.95] }}
      >
        {parts.map((p) => {
          const share = p.value / b.finalYear;
          return (
            <div
              key={p.key}
              title={`${p.label}: ${p.value} of ${b.finalYear}`}
              className="flex h-full min-w-[4px] items-center rounded"
              style={{ flex: `${p.value} 1 0`, backgroundColor: p.color }}
            >
              {/* Inline count only where it fits; the line below lists all. */}
              {share >= 0.12 && (
                <span
                  className="pl-2.5 text-sm font-semibold"
                  style={{ color: p.text }}
                >
                  {p.value}
                </span>
              )}
            </div>
          );
        })}
      </motion.div>

      <p className="mt-2 text-sm text-text-muted">
        <span className="font-semibold text-gray-800">{b.placed}</span> placed ·{" "}
        <span className="font-semibold text-gray-800">{b.higherStudies}</span>{" "}
        higher studies ·{" "}
        <span className="font-semibold text-gray-800">{b.entrepreneurs}</span>{" "}
        entrepreneurship
        {b.others > 0 && (
          <>
            {" "}
            · <span className="font-semibold text-gray-800">{b.others}</span>{" "}
            others
          </>
        )}
      </p>
    </div>
  );
}

function Legend({
  items,
}: {
  items: { label: string; color: string; line?: boolean }[];
}) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700">
      {items.map((it) => (
        <span key={it.label} className="flex items-center gap-2">
          <span
            className={`inline-block ${it.line ? "h-[3px] w-5 rounded-full" : "h-3 w-3 rounded-sm"}`}
            style={{ backgroundColor: it.color }}
          />
          {it.label}
        </span>
      ))}
    </div>
  );
}

export default function PlacementStory() {
  const reduced = useReducedMotion();
  // default to the latest year
  const [active, setActive] = useState(series.length - 1);
  const [hover, setHover] = useState<number | null>(null);

  const tip = hover ?? active;
  const row = series[active];

  const funnel = useMemo(
    () => [
      { label: "Companies on campus", value: row.companies, color: BLUE_SOFT },
      { label: "Offers made", value: row.offers, color: BLUE },
      { label: "Students selected", value: row.selected, color: GREEN },
    ],
    [row],
  );
  const funnelMax = Math.max(...funnel.map((f) => f.value));

  return (
    <div className="space-y-14">
      {/* ── A. Animated headline KPIs ─────────────────────── */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { v: 22.5, dec: 2, pre: "₹", suf: "", label: "LPA highest, 2025–26", hot: true },
            { v: 12.45, dec: 2, pre: "₹", suf: "", label: "LPA average, 2025–26" },
            { v: 70, dec: 0, pre: "", suf: "%+", label: "3-Year Placement Rate" },
            { v: 80, dec: 0, pre: "", suf: "+", label: "Recruiters (4-year)" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <TiltCard
                className={`rounded-xl p-5 text-center border ${
                  s.hot
                    ? "bg-chart-green/10 border-chart-green/25"
                    : "bg-primary/5 border-primary/10"
                }`}
              >
                <Counter
                  value={s.v}
                  prefix={s.pre}
                  suffix={s.suf}
                  decimals={s.dec}
                  className="text-3xl font-bold text-primary"
                />
                <p className="text-sm text-text-muted mt-1">{s.label}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── B. Placement index by graduating batch ────────── */}
      <section>
        <h2 className="text-2xl font-bold text-primary mb-1">
          Placement Index by Batch
        </h2>
        <p className="text-text-muted mb-6">
          What each graduating batch went on to do: placed in a job, admitted
          for higher studies, or started a venture.
        </p>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-4xl font-bold text-primary leading-none">
                {avgIndex.toFixed(2)}%
              </p>
              <p className="mt-1.5 text-sm text-text-muted">
                Average placement index, last three batches
              </p>
            </div>
            <Legend
              items={OUTCOME_KEYS.map((k) => ({ label: k.label, color: k.color }))}
            />
          </div>

          <div className="space-y-6">
            {batches.map((b, i) => (
              <OutcomeBar key={b.batch} b={b} delay={i * 0.12} />
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-text-muted">
          Placement index = (placed + higher studies + entrepreneurship) ÷
          final-year students × 100. The average is taken over the three
          batch values.
        </p>
      </section>

      {/* ── C. Package trend line chart ───────────────────── */}
      <section>
        <h2 className="text-2xl font-bold text-primary mb-1">Package Trends</h2>
        <p className="text-text-muted mb-6">
          Highest and average package (₹ lakh per annum) over four placement
          seasons. Click a season to open it in the Year Explorer below.
        </p>

        <div className="rounded-2xl border border-gray-200 bg-white p-3 sm:p-5">
          <div className="mb-2 px-1">
            <Legend
              items={[
                { label: "Highest package", color: BLUE, line: true },
                { label: "Average package", color: GREEN, line: true },
              ]}
            />
          </div>
          <PackageTrendChart
            tip={tip}
            active={active}
            onHover={setHover}
            onSelect={setActive}
          />
        </div>
      </section>

      {/* ── D. Year explorer + conversion funnel ──────────── */}
      <section>
        <h2 className="text-2xl font-bold text-primary mb-1">Year Explorer</h2>
        <p className="text-text-muted mb-6">
          Pick a season to see how recruiter drives turned into offers and
          final selections.
        </p>

        {/* year tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {series.map((d, i) => (
            <button
              key={d.year}
              type="button"
              onClick={() => setActive(i)}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active === i
                  ? "text-white"
                  : "text-text-muted hover:text-primary"
              }`}
            >
              {active === i && (
                <motion.span
                  layoutId="year-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {d.year}
                {d.ongoing && (
                  <span
                    title="Drive ongoing"
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      active === i ? "bg-[#8fd4a8]" : "bg-chart-green"
                    }`}
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* funnel */}
          <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <div className="space-y-5">
              {funnel.map((f, i) => (
                <div key={f.label}>
                  <div className="mb-1.5 flex items-baseline justify-between text-base">
                    <span className="flex items-center gap-2 font-medium text-gray-700">
                      <span
                        className="inline-block h-3 w-3 rounded-sm"
                        style={{ backgroundColor: f.color }}
                      />
                      {f.label}
                    </span>
                    <motion.span
                      key={`${f.label}-${active}`}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-xl font-bold text-primary"
                    >
                      {f.value}
                    </motion.span>
                  </div>
                  <div className="h-7 w-full overflow-hidden rounded-md bg-[#f3efe7]">
                    <motion.div
                      className="h-full rounded-md"
                      style={{ backgroundColor: f.color }}
                      initial={false}
                      animate={{ width: `${(f.value / funnelMax) * 100}%` }}
                      transition={{
                        duration: reduced ? 0 : 0.6,
                        ease: [0.21, 0.65, 0.32, 0.95],
                        delay: i * 0.06,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-text-muted">
              Conversion from companies on campus to final selections for{" "}
              <span className="font-semibold text-primary">{row.year}</span>
              {row.ongoing && " (drive ongoing)"}.
            </p>
          </div>

          {/* package readout */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            {[
              { label: "Highest package", value: row.maxLPA, color: BLUE },
              { label: "Average package", value: row.avgLPA, color: GREEN },
            ].map((m) => (
              <TiltCard
                key={m.label}
                className="flex flex-col justify-center rounded-2xl border border-gray-200 bg-surface p-5"
              >
                <motion.p
                  key={`${m.label}-${active}`}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-3xl font-bold text-primary"
                >
                  ₹{m.value}
                </motion.p>
                <p className="mt-1 flex items-center gap-2 text-sm text-text-muted">
                  <span
                    className="inline-block h-[3px] w-4 rounded-full"
                    style={{ backgroundColor: m.color }}
                  />
                  {m.label} (LPA)
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── E. Recruiters & packages ──────────────────────── */}
      <section>
        <h2 className="text-2xl font-bold text-primary mb-1">
          Recruiters &amp; Packages
        </h2>
        <p className="text-text-muted mb-6">
          Companies that hired from the current 2025–26 drive — the CTC offered
          and the role, highest package first.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-surface text-primary">
                <th className="px-4 py-3 font-semibold">Company</th>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Package (CTC)
                </th>
                <th className="px-4 py-3 font-semibold">Role</th>
              </tr>
            </thead>
            <tbody>
              {recruiterOffers.map((o, i) => (
                <tr
                  key={o.company}
                  className={i % 2 ? "bg-surface/40" : "bg-white"}
                >
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {o.company}
                  </td>
                  <td className="px-4 py-3 font-bold text-chart-green-ink whitespace-nowrap">
                    {o.ctc}
                  </td>
                  <td className="px-4 py-3 text-text-muted">{o.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-text-muted">
          CTC = annual cost-to-company as recorded in the department placement
          sheet; a range means multiple roles or offers at that company.
        </p>

        <div className="mt-8">
          <h3 className="text-lg font-bold text-primary mb-3">
            Other recruiters from recent drives
          </h3>
          <div className="flex flex-wrap gap-2">
            {otherRecruiters.map((r) => (
              <span
                key={r}
                className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm"
              >
                {r}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
