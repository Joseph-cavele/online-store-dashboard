


import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ─── Constants ────────────────────────────────────────────────────────────────

const RANGES = ["7D", "14D", "30D", "90D"];

const RANGE_SLICE = {
  "7D": 7,
  "14D": 14,
  "30D": 30,
  "90D": 90,
};

const SERIES = [
  { key: "sent",   label: "Sent",   color: "#7c3aed" },
  { key: "opens",  label: "Opens",  color: "#0ea5e9" },
  { key: "clicks", label: "Clicks", color: "#10b981" },
];

// ─── Generate 90 days of realistic mock data ─────────────────────────────────

function generateData() {
  const days = [];
  const now = new Date();
  for (let i = 89; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const sent   = Math.round(8000 + Math.random() * 6000);
    const opens  = Math.round(sent * (0.28 + Math.random() * 0.18));
    const clicks = Math.round(opens * (0.12 + Math.random() * 0.14));
    days.push({ day: label, sent, opens, clicks });
  }
  return days;
}

const Data = generateData();

// ─── Sub-components ───────────────────────────────────────────────────────────

function LegendDot({ color, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition-all duration-150 border cursor-pointer"
      style={{
        background: active ? `${color}15` : "transparent",
        borderColor: active ? `${color}40` : "#e2e8f0",
        color: active ? color : "#94a3b8",
      }}
    >
      <span
        className="inline-block w-2 h-2 rounded-full transition-all duration-150"
        style={{ background: active ? color : "#cbd5e1" }}
      />
      {label}
    </button>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 min-w-[140px]">
      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
        {label}
      </p>
      {payload.map(({ name, value, color }) => (
        <div key={name} className="flex items-center justify-between gap-4 mb-1 last:mb-0">
          <div className="flex items-center gap-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: color }}
            />
            <span className="text-[12px] text-slate-500">{name}</span>
          </div>
          <span className="text-[12px] font-bold text-slate-800 font-mono">
            {value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function EmailPerformanceChart() {
  const [range, setRange] = useState("30D");
  const [hidden, setHidden] = useState({});

  const sliced = Data.slice(-RANGE_SLICE[range]);

  const toggleSeries = (key) =>
    setHidden((prev) => ({ ...prev, [key]: !prev[key] }));

  const tickInterval =
    RANGE_SLICE[range] <= 7 ? 0 : RANGE_SLICE[range] <= 14 ? 1 : 4;

  return (
    <div className="bg-white rounded-2xl h-[600px] border border-slate-200 p-5 md:p-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="text-[16px] font-bold text-slate-800 tracking-tight">
            Email Performance
          </h2>
          <p className="text-[12px] text-slate-400 mt-0.5 tracking-wide">
            Daily sent · opens · clicks
          </p>
        </div>

        {/* Range selector — FIX 1: onClick wired to setRange */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1 self-start">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`
                px-3 py-1.5 rounded-md text-[12px] font-semibold
                transition-all duration-150 border-none cursor-pointer
                ${range === r
                  ? "bg-white text-violet-600 shadow-sm"
                  : "bg-transparent text-slate-500 hover:text-slate-700"
                }
              `}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-1.5 flex-wrap mb-4">
        {SERIES.map(({ key, label, color }) => (
          <LegendDot
            key={key}
            color={color}
            label={label}
            active={!hidden[key]}
            onClick={() => toggleSeries(key)}
          />
        ))}
      </div>

      {/* Chart */}
      <div className="h-[280px] md:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={sliced}
            margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#f1f5f9"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 11, fill: "#94a3b8", fontFamily: "monospace" }}
              tickLine={false}
              axisLine={false}
              interval={tickInterval}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#94a3b8", fontFamily: "monospace" }}
              tickLine={false}
              axisLine={false}
              /* FIX 2: was `v=>v=>1000` (double arrow / always a function).
                 Corrected to a proper ternary comparison. */
              tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(1)}K` : v}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: "#e2e8f0", strokeWidth: 1 }}
            />
            {SERIES.map(({ key, label, color }) => (
              <Line
                key={key}
                /* FIX 3: dataKey was missing entirely — lines rendered flat */
                dataKey={key}
                type="monotone"
                name={label}
                stroke={color}
                /* FIX 4: strokeWidth must be a number, not an object.
                   The dot config object {r, fill, strokeWidth} belongs on the `dot` prop. */
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: color, strokeWidth: 0 }}
                hide={!!hidden[key]}
                strokeOpacity={hidden[key] ? 0 : 1}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Footer summary */}
      <div className="grid grid-cols-3 gap-4 mt-5 pt-4 border-t border-slate-100">
        {SERIES.map(({ key, label, color }) => {
          const total = sliced.reduce((sum, d) => sum + d[key], 0);
          const avg = Math.round(total / sliced.length);
          return (
            <div key={key}>
              <p className="text-[10.5px] text-slate-400 uppercase tracking-widest mb-1">
                {label}
              </p>
              <p
                className="text-[18px] font-bold leading-none"
                style={{ color }}
              >
                {total.toLocaleString()}
              </p>
              <p className="text-[10.5px] text-slate-400 font-mono mt-0.5">
                avg {avg.toLocaleString()}/day
              </p>
            </div>
          );
        })}
      </div>

    </div>
  );
}
    
            

                    

    

            

