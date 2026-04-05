import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from "recharts";

const BAR_DATA = [
  { month: "Jan", sales: 42000 },
  { month: "Feb", sales: 55000 },
  { month: "Mar", sales: 47000 },
  { month: "Apr", sales: 63000 },
  { month: "May", sales: 58000 },
  { month: "Jun", sales: 71000 },
  { month: "Jul", sales: 84200 },
  { month: "Aug", sales: 76500 },
  { month: "Sep", sales: 91000 },
  { month: "Oct", sales: 88000 },
  { month: "Nov", sales: 104000 },
  { month: "Dec", sales: 120000 },
];

function BarTooltip(props) {
  const { active, payload, label } = props || {};
  if (!active || !Array.isArray(payload) || !payload.length) return null;
  const val = payload[0]?.value != null ? Number(payload[0].value) : 0;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-3 py-2 shadow-lg text-xs"
      style={{ fontFamily: "'DM Mono',monospace" }}>
      <p className="text-gray-400 mb-0.5">{label}</p>
      <p className="font-bold text-gray-800">${val.toLocaleString()}</p>
    </div>
  );
}

export default function ProductSalesBarChart() {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 w-full md:h-full  h-[380px] flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-0.5"
            style={{ fontFamily: "'DM Mono',monospace" }}>Monthly</p>
          <h2 className="text-base sm:text-lg font-black text-gray-900 tracking-tight">Product Sales</h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm bg-violet-200" />
            <span className="text-[10px] text-gray-400" style={{ fontFamily: "'DM Mono',monospace" }}>Previous</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm bg-violet-500" />
            <span className="text-[10px] text-gray-400" style={{ fontFamily: "'DM Mono',monospace" }}>Current</span>
          </div>
          <span className="text-[10px] bg-violet-50 text-violet-500 font-semibold px-3 py-1 rounded-full"
            style={{ fontFamily: "'DM Mono',monospace" }}>2026</span>
        </div>
      </div>
      <div className="flex-1 min-h-0">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={BAR_DATA} barSize={20} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="month"
            tick={{ fontSize: 10, fontFamily: "'DM Mono',monospace", fill: "#94a3b8" }}
            axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fontSize: 10, fontFamily: "'DM Mono',monospace", fill: "#94a3b8" }}
            axisLine={false} tickLine={false}
            tickFormatter={v => `$${v / 1000}k`} />
          <Tooltip content={<BarTooltip />} cursor={{ fill: "#f8fafc", radius: 6 }} />
          <Bar dataKey="sales" radius={[6, 6, 0, 0]}>
            {BAR_DATA.map((_, i) => (
              <Cell key={i} fill={i === BAR_DATA.length - 1 ? "#6c63ff" : "#e0deff"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
}