import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const PIE_DATA = [
  { name: "Delivered", value: 54, color: "#6c63ff" },
  { name: "Pending",   value: 24, color: "#f59e0b" },
  { name: "Cancelled", value: 13, color: "#f43f5e" },
  { name: "Returned",  value: 9,  color: "#10b981" },
];

const TOTAL_ORDERS = 2140;

function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-3 py-2 shadow-lg text-xs"
      style={{ fontFamily: "'DM Mono',monospace" }}>
      <p className="font-bold mb-0.5" style={{ color: d.color }}>{d.name}</p>
      <p className="text-gray-500">{d.value}% · {Math.round(TOTAL_ORDERS * d.value / 100).toLocaleString()} orders</p>
    </div>
  );
}

export default function OrdersPieChart() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="">
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 md:w-full md:h-[380px] w-[380px] h-[380px] flex flex-col">

        {/* Header */}
        <div className="mb-3">
          <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-0.5"
            style={{ fontFamily: "'DM Mono',monospace" }}>Breakdown</p>
          <h2 className="text-base sm:text-lg font-black text-gray-900 tracking-tight">Orders</h2>
        </div>

        {/* Donut */}
        <div className="relative flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={PIE_DATA}
                cx="50%" cy="50%"
                innerRadius={55} outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
                onMouseEnter={(_, i) => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {PIE_DATA.map((entry, i) => (
                  <Cell key={i} fill={entry.color}
                    opacity={activeIndex === null || activeIndex === i ? 1 : 0.35}
                    style={{ transition: "opacity 0.2s ease", cursor: "pointer" }} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {activeIndex !== null ? (
              <>
                <span className="text-xl font-black leading-none"
                  style={{ color: PIE_DATA[activeIndex].color, fontFamily: "sans-serif" }}>
                  {PIE_DATA[activeIndex].value}%
                </span>
                <span className="text-[9px] text-gray-400 mt-0.5"
                  style={{ fontFamily: "'DM Mono',monospace" }}>
                  {PIE_DATA[activeIndex].name}
                </span>
              </>
            ) : (
              <>
                <span className="text-xl font-black text-gray-800 leading-none"
                  style={{ fontFamily: "sans-serif" }}>
                  {TOTAL_ORDERS.toLocaleString()}
                </span>
                <span className="text-[9px] text-gray-400 mt-0.5"
                  style={{ fontFamily: "'DM Mono',monospace" }}>total orders</span>
              </>
            )}
          </div>
        </div>

        {/* Stats list */}
        <div className="space-y-2 pt-3 border-t border-gray-100 mt-2">
          {PIE_DATA.map((d, i) => (
            <div key={d.name}
              className="flex items-center gap-2 cursor-pointer"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="w-1 h-7 rounded-full shrink-0" style={{ background: d.color }} />
              <div className="flex-1">
                <p className="text-[10px] font-semibold text-gray-700 leading-none">{d.name}</p>
                <p className="text-[9px] text-gray-400"
                  style={{ fontFamily: "'DM Mono',monospace" }}>
                  {Math.round(TOTAL_ORDERS * d.value / 100).toLocaleString()} orders
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black" style={{ color: d.color }}>{d.value}%</p>
                <div className="w-14 h-1 bg-gray-100 rounded-full overflow-hidden mt-0.5">
                  <div className="h-full rounded-full" style={{ width: `${d.value}%`, background: d.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}