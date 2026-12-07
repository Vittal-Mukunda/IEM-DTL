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
const INK = "var(--primary)";
const MUTED = "var(--text-muted)";

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ── Placement index per batch ───────────────────────────── */
const batches = batchOutcomes.map((b) => ({
  ...b,
  index: r2(((b.placed + b.higherStudies + b.entrepreneurs) / b.finalYear) * 100),
}));
// Average of the rounded per-batch values, as the department reports it.
const avgIndex = r2(
  batches.reduce((s, b) => s + b.index, 0) / batches.length,
);

/* ── Column chart, drawn at real pixel size ──────────────── */

type ColSeries = { label: string; color: string };
type ColGroup = { label: string; sub?: string; values: number[] };

/** Width of the element, so SVG text is drawn 1:1 instead of being
 *  scaled down on phones. Server and first client render use `initial`. */
function useWidth(initial = 720) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setW(Math.max(260, Math.round(entry.contentRect.width)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

/** A column with a 4px rounded top and a square foot on the baseline. */
function colPath(x: number, y: number, w: number, h: number) {
  if (h <= 0) return "";
  const r = Math.min(4, w / 2, h);
  return `M ${r2(x)} ${r2(y + h)} V ${r2(y + r)} Q ${r2(x)} ${r2(y)} ${r2(x + r)} ${r2(y)} H ${r2(x + w - r)} Q ${r2(x + w)} ${r2(y)} ${r2(x + w)} ${r2(y + r)} V ${r2(y + h)} Z`;
}

function ColumnChart({
  groups,
  series: cols,
  yMax,
  yTicks,
  unit,
  fmt = (v) => String(v),
  ariaLabel,
  active,
  onHover,
  onSelect,
}: {
  groups: ColGroup[];
  series: ColSeries[];
  yMax: number;
  yTicks: number[];
  unit: string;
  fmt?: (v: number) => string;
  ariaLabel: string;
  active?: number;
  onHover?: (i: number | null) => void;
  onSelect?: (i: number) => void;
}) {
  const reduced = useReducedMotion();
  const [boxRef, w] = useWidth();
  const inView = useInView(boxRef, { once: true, margin: "-60px" });

  const narrow = w < 480;
  const fs = narrow ? 12 : 13;
  const hasSub = groups.some((g) => g.sub);
  const H = narrow ? 260 : 300;
  const PAD = { l: 34, r: 6, t: 34, b: hasSub ? 50 : 32 };
  const plotW = w - PAD.l - PAD.r;
  const plotH = H - PAD.t - PAD.b;
  const slot = plotW / groups.length;
  const n = cols.length;
  const gap = n > 1 ? 3 : 0;
  const barW = Math.min(n > 1 ? 40 : 64, (slot * 0.74 - gap * (n - 1)) / n);
  const groupW = barW * n + gap * (n - 1);
  const yAt = (v: number) => PAD.t + (1 - v / yMax) * plotH;
  const baseline = yAt(0);

  return (
    <div ref={boxRef} className="w-full">
      <svg
        width={w}
        height={H}
        viewBox={`0 0 ${w} ${H}`}
        className="block max-w-full"
        role="img"
        aria-label={ariaLabel}
      >
        {/* y unit */}
        <text x={0} y={13} fontSize={12} fill={MUTED}>
          {unit}
        </text>

        {/* y gridlines */}
        {yTicks.map((g) => (
          <g key={g}>
            <line
              x1={PAD.l}
              x2={w - PAD.r}
              y1={r2(yAt(g))}
              y2={r2(yAt(g))}
              stroke={g === 0 ? "#c9c3b8" : "#ece7de"}
              strokeWidth={1}
            />
            <text
              x={PAD.l - 7}
              y={r2(yAt(g) + 4)}
              textAnchor="end"
              fontSize={12}
              fill={MUTED}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {g}
            </text>
          </g>
        ))}

        {groups.map((g, gi) => {
          const cx = PAD.l + slot * gi + slot / 2;
          const x0 = cx - groupW / 2;
          const on = active === gi;
          return (
            <g key={g.label}>
              {/* selected season: a light band behind its columns */}
              {on && (
                <rect
                  x={r2(cx - slot / 2 + 4)}
                  y={PAD.t - 26}
                  width={r2(slot - 8)}
                  height={r2(baseline - PAD.t + 26)}
                  rx={6}
                  fill="#f4f0e8"
                />
              )}

              {g.values.map((v, si) => {
                const x = x0 + si * (barW + gap);
                const top = yAt(v);
                return (
                  <g key={cols[si].label}>
                    <motion.path
                      d={colPath(x, top, barW, baseline - top)}
                      fill={cols[si].color}
                      // grow up from the baseline (motion's own origin
                      // prop; a CSS transform-origin is overwritten)
                      style={{ originY: 1 }}
                      initial={reduced ? false : { scaleY: 0 }}
                      animate={inView || reduced ? { scaleY: 1 } : undefined}
                      transition={{
                        duration: 0.7,
                        delay: gi * 0.08 + si * 0.05,
                        ease: [0.21, 0.65, 0.32, 0.95],
                      }}
                    >
                      <title>{`${g.label} · ${cols[si].label}: ${fmt(v)}`}</title>
                    </motion.path>
                    <motion.text
                      x={r2(x + barW / 2)}
                      y={r2(top - 7)}
                      textAnchor="middle"
                      fontSize={fs}
                      fontWeight={on ? 700 : 600}
                      fill={INK}
                      initial={reduced ? false : { opacity: 0 }}
                      animate={inView || reduced ? { opacity: 1 } : undefined}
                      transition={{ duration: 0.3, delay: 0.5 + gi * 0.08 }}
                    >
                      {fmt(v)}
                    </motion.text>
                  </g>
                );
              })}

              {/* x labels */}
              <text
                x={r2(cx)}
                y={r2(baseline + 20)}
                textAnchor="middle"
                fontSize={fs}
                fontWeight={on ? 700 : 500}
                fill={on || active === undefined ? INK : MUTED}
              >
                {g.label}
              </text>
              {g.sub && (
                <text
                  x={r2(cx)}
                  y={r2(baseline + 38)}
                  textAnchor="middle"
                  fontSize={12}
                  fill={MUTED}
                >
                  {g.sub}
                </text>
              )}

              {/* hit area: the whole column slot */}
              {onSelect && (
                <rect
                  x={r2(PAD.l + slot * gi)}
                  y={0}
                  width={r2(slot)}
                  height={H}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => onHover?.(gi)}
                  onMouseLeave={() => onHover?.(null)}
                  onClick={() => onSelect(gi)}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Legend({
  items,
}: {
  items: { label: string; color: string }[];
}) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700">
      {items.map((it) => (
        <span key={it.label} className="flex items-center gap-2">
          <span
            className="inline-block h-3 w-3 rounded-sm"
            style={{ backgroundColor: it.color }}
          />
          {it.label}
        </span>
      ))}
    </div>
  );
}

const OUTCOME_SERIES: ColSeries[] = [
  { label: "Placed", color: GREEN },
  { label: "Higher studies", color: BLUE },
  { label: "Entrepreneurship", color: AMBER },
];

const PACKAGE_SERIES: ColSeries[] = [
  { label: "Highest package", color: BLUE },
  { label: "Average package", color: GREEN },
];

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

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-bold text-primary">
                Placement index
              </h3>
              <p className="text-sm text-text-muted whitespace-nowrap">
                Average{" "}
                <span className="text-base font-bold text-primary">
                  {avgIndex.toFixed(2)}%
                </span>
              </p>
            </div>
            <ColumnChart
              groups={batches.map((b) => ({
                label: b.batch,
                sub: `${b.finalYear} students`,
                values: [b.index],
              }))}
              series={[{ label: "Placement index", color: GREEN }]}
              yMax={100}
              yTicks={[0, 25, 50, 75, 100]}
              unit="%"
              fmt={(v) => `${v.toFixed(2)}%`}
              ariaLabel={`Placement index by batch: ${batches
                .map((b) => `${b.batch} ${b.index}%`)
                .join(", ")}; average ${avgIndex}%.`}
            />
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
            <h3 className="mb-2 text-lg font-bold text-primary">
              Students by outcome
            </h3>
            <div className="mb-3">
              <Legend items={OUTCOME_SERIES} />
            </div>
            <ColumnChart
              groups={batches.map((b) => ({
                label: b.batch,
                sub: `${b.finalYear} students`,
                values: [b.placed, b.higherStudies, b.entrepreneurs],
              }))}
              series={OUTCOME_SERIES}
              yMax={60}
              yTicks={[0, 20, 40, 60]}
              unit="Students"
              ariaLabel={`Students by outcome: ${batches
                .map(
                  (b) =>
                    `${b.batch}: ${b.placed} placed, ${b.higherStudies} higher studies, ${b.entrepreneurs} entrepreneurship, of ${b.finalYear}`,
                )
                .join("; ")}.`}
            />
          </div>
        </div>
        <p className="mt-2 text-xs text-text-muted">
          Placement index = (placed + higher studies + entrepreneurship) ÷
          final-year students × 100. The average is taken over the three
          batch values.
        </p>
      </section>

      {/* ── C. Package trends ─────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-bold text-primary mb-1">Package Trends</h2>
        <p className="text-text-muted mb-6">
          Highest and average package (₹ lakh per annum) over four placement
          seasons. Click a season to open it in the Year Explorer below.
        </p>

        <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
          <div className="mb-3">
            <Legend items={PACKAGE_SERIES} />
          </div>
          <ColumnChart
            groups={series.map((d) => ({
              label: d.year,
              values: [d.maxLPA, d.avgLPA],
            }))}
            series={PACKAGE_SERIES}
            yMax={25}
            yTicks={[0, 5, 10, 15, 20, 25]}
            unit="₹ LPA"
            ariaLabel={`Highest and average package by season: ${series
              .map(
                (d) =>
                  `${d.year} highest ₹${d.maxLPA} LPA, average ₹${d.avgLPA} LPA`,
              )
              .join("; ")}.`}
            active={tip}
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
                    className="inline-block h-3 w-3 rounded-sm"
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
