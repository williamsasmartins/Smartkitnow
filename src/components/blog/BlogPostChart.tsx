// src/components/blog/BlogPostChart.tsx
// Renders a post's chart from figures that also appear in its body copy.
//
// This is the post's required visual. It is deliberately NOT decorative stock
// art: every post on this site answers a numeric question, so the honest
// illustration is the post's own worked numbers plotted back to the reader.
// That also means there is no image file to host, license, or 404 on.

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { BlogChart } from "@/data/blogData";

/** Series colors, in plot order. Mirrors the palette the calculators use. */
const SERIES_COLORS = ["#3c83f6", "#f59e0b", "#10b981", "#8b5cf6"] as const;

interface BlogPostChartProps {
  chart: BlogChart;
}

export default function BlogPostChart({ chart }: BlogPostChartProps) {
  const {
    type,
    title,
    caption,
    categories,
    series,
    xLabel,
    yLabel,
    valuePrefix = "",
    valueSuffix = "",
  } = chart;

  // Nothing to plot — render nothing rather than an empty axis frame.
  if (categories.length === 0 || series.length === 0) return null;

  // Recharts wants one row per category with a key per series.
  const data = categories.map((category, i) => {
    const row: Record<string, string | number> = { category };
    for (const s of series) row[s.name] = s.values[i] ?? 0;
    return row;
  });

  const formatValue = (value: number) =>
    `${valuePrefix}${value.toLocaleString("en-US")}${valueSuffix}`;

  const ChartRoot = type === "line" ? LineChart : BarChart;

  return (
    <figure className="my-8 rounded-lg border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-1 text-xl font-semibold text-slate-900 dark:text-white">{title}</h2>
      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">{caption}</p>

      <div className="h-[320px] w-full" role="img" aria-label={`${title}. ${caption}`}>
        <ResponsiveContainer width="100%" height="100%">
          <ChartRoot data={data} margin={{ top: 8, right: 16, bottom: xLabel ? 24 : 8, left: 8 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis
              dataKey="category"
              tick={{ fontSize: 12 }}
              label={
                xLabel ? { value: xLabel, position: "insideBottom", offset: -16, fontSize: 12 } : undefined
              }
            />
            <YAxis
              tick={{ fontSize: 12 }}
              tickFormatter={(v: number) => formatValue(v)}
              width={78}
              label={
                yLabel
                  ? { value: yLabel, angle: -90, position: "insideLeft", fontSize: 12 }
                  : undefined
              }
            />
            <RechartsTooltip formatter={(v) => formatValue(Number(v))} />
            {series.length > 1 && <Legend wrapperStyle={{ fontSize: 12 }} />}
            {series.map((s, i) =>
              type === "line" ? (
                <Line
                  key={s.name}
                  type="monotone"
                  dataKey={s.name}
                  stroke={SERIES_COLORS[i % SERIES_COLORS.length]}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              ) : (
                <Bar
                  key={s.name}
                  dataKey={s.name}
                  fill={SERIES_COLORS[i % SERIES_COLORS.length]}
                  radius={[4, 4, 0, 0]}
                  isAnimationActive={false}
                />
              ),
            )}
          </ChartRoot>
        </ResponsiveContainer>
      </div>

      {/* The same numbers in text, so the figure is not the only way to read
          them — crawlers and screen readers get the values, not just a canvas. */}
      <figcaption className="sr-only">
        {series
          .map(
            (s) =>
              `${s.name}: ${categories
                .map((c, i) => `${c} ${formatValue(s.values[i] ?? 0)}`)
                .join(", ")}`,
          )
          .join(". ")}
      </figcaption>
    </figure>
  );
}
