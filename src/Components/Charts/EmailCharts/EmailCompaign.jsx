

import { useState, useMemo } from "react";
import {
  Send, Clock, PauseCircle, CheckCircle2, XCircle,
  ChevronUp, ChevronDown, ChevronRight, ChevronLeft,
  Search, SlidersHorizontal, MoreHorizontal,
  ArrowUpRight, Users, MousePointerClick, Eye, TrendingUp
} from "lucide-react";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const CAMPAIGNS = [
  {
    id: "cmp_001",
    name: "Q2 Product Update Newsletter",
    tag: "Newsletter",
    status: "sent",
    audience: 12480,
    sent: 12480,
    opens: 4194,
    clicks: 812,
    unsubscribes: 23,
    sentAt: "Jun 12, 2025",
  },
  {
    id: "cmp_002",
    name: "Flash Sale — 40% Off Ends Tonight",
    tag: "Promotional",
    status: "sent",
    audience: 9340,
    sent: 9310,
    opens: 3820,
    clicks: 1540,
    unsubscribes: 41,
    sentAt: "Jun 10, 2025",
  },
  {
    id: "cmp_003",
    name: "Welcome to Mailframe 🎉",
    tag: "Onboarding",
    status: "sent",
    audience: 560,
    sent: 560,
    opens: 490,
    clicks: 320,
    unsubscribes: 2,
    sentAt: "Jun 9, 2025",
  },
  {
    id: "cmp_004",
    name: "Re-engagement: We Miss You",
    tag: "Retention",
    status: "sent",
    audience: 8910,
    sent: 8872,
    opens: 1820,
    clicks: 304,
    unsubscribes: 118,
    sentAt: "Jun 7, 2025",
  },
  {
    id: "cmp_005",
    name: "May Monthly Digest",
    tag: "Newsletter",
    status: "sent",
    audience: 11200,
    sent: 11190,
    opens: 3360,
    clicks: 540,
    unsubscribes: 30,
    sentAt: "May 31, 2025",
  },
  {
    id: "cmp_006",
    name: "Summer Collection Launch",
    tag: "Promotional",
    status: "scheduled",
    audience: 14200,
    sent: 0,
    opens: 0,
    clicks: 0,
    unsubscribes: 0,
    sentAt: "Jun 18, 2025",
  },
  {
    id: "cmp_007",
    name: "Weekly Tips & Tricks — Vol. 24",
    tag: "Newsletter",
    status: "draft",
    audience: 0,
    sent: 0,
    opens: 0,
    clicks: 0,
    unsubscribes: 0,
    sentAt: "—",
  },
  {
    id: "cmp_008",
    name: "Your Invoice #4821 is Ready",
    tag: "Transactional",
    status: "sent",
    audience: 3204,
    sent: 3204,
    opens: 2980,
    clicks: 1870,
    unsubscribes: 1,
    sentAt: "Jun 5, 2025",
  },
  {
    id: "cmp_009",
    name: "Feedback Request — NPS Survey",
    tag: "Retention",
    status: "paused",
    audience: 5600,
    sent: 2100,
    opens: 760,
    clicks: 210,
    unsubscribes: 14,
    sentAt: "Jun 3, 2025",
  },
  {
    id: "cmp_010",
    name: "Referral Program Announcement",
    tag: "Promotional",
    status: "sent",
    audience: 10500,
    sent: 10488,
    opens: 3670,
    clicks: 980,
    unsubscribes: 55,
    sentAt: "May 28, 2025",
  }
  
];

// ─── Config ───────────────────────────────────────────────────────────────────

const STATUS_CONFIG = {
  sent: {
    icon: CheckCircle2,
    label: "Sent",
    color: "#10b981",
    bg: "#10b98115",
  },
  scheduled: {
    icon: Clock,
    label: "Scheduled",
    color: "#0ea5e9",
    bg: "#0ea5e915",
  },
  draft: {
    icon: PauseCircle,
    label: "Draft",
    color: "#94a3b8",
    bg: "#94a3b815",
  },
  paused: {
    icon: XCircle,
    label: "Paused",
    color: "#f59e0b",
    bg: "#f59e0b15",
  },
};

const TAG_CONFIG = {
  Newsletter:    { color: "#7c3aed", bg: "#7c3aed12" },
  Promotional:   { color: "#ec4899", bg: "#ec489912" },
  Onboarding:    { color: "#0ea5e9", bg: "#0ea5e912" },
  Retention:     { color: "#f59e0b", bg: "#f59e0b12" },
  Transactional: { color: "#10b981", bg: "#10b98112" },
};

const COLUMNS = [
  { key: "name",          label: "Campaign",     sortable: true  },
  { key: "status",        label: "Status",       sortable: true  },
  { key: "audience",      label: "Audience",     sortable: true  },
  { key: "openRate",      label: "Open Rate",    sortable: true  },
  { key: "clickRate",     label: "Click Rate",   sortable: true  },
  { key: "unsubscribes",  label: "Unsubs",       sortable: true  },
  { key: "sentAt",        label: "Date",         sortable: false },
  { key: "actions",       label: "",             sortable: false },
];

const STATUS_FILTERS = ["All", "Sent", "Scheduled", "Draft", "Paused"];
const PAGE_SIZE = 8;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function pct(num, denom) {
  if (!denom) return 0;
  return ((num / denom) * 100).toFixed(1);
}

function MiniBar({ value, color }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-14 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${Math.min(value, 100)}%`, background: color }}
        />
      </div>
      <span className="text-[12px] font-mono font-semibold text-slate-700">
        {value}%
      </span>
    </div>
  );
}

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold"
      style={{ color: cfg.color, background: cfg.bg }}
    >
      <Icon size={10} strokeWidth={2.5} />
      {cfg.label}
    </span>
  );
}

function TagPill({ tag }) {
  const cfg = TAG_CONFIG[tag] ?? { color: "#64748b", bg: "#64748b12" };
  return (
    <span
      className="inline-block px-2 py-0.5 rounded-md text-[10.5px] font-semibold"
      style={{ color: cfg.color, background: cfg.bg }}
    >
      {tag}
    </span>
  );
}

function SortIcon({ col, sortKey, sortDir }) {
  if (sortKey !== col)
    return <ChevronUp size={12} className="text-slate-200" />;
  return sortDir === "asc"
    ? <ChevronUp size={12} className="text-violet-500" />
    : <ChevronDown size={12} className="text-violet-500" />;
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function EmailCampaignTable() {
  const [search, setSearch]       = useState("");
  const [statusFilter, setStatus] = useState("All");
  const [sortKey, setSortKey]     = useState("sentAt");
  const [sortDir, setSortDir]     = useState("desc");
  const [page, setPage]           = useState(1);
  const [selected, setSelected]   = useState(new Set());

  // Enrich rows with computed rates
  const enriched = useMemo(() =>
    CAMPAIGNS.map((c) => ({
      ...c,
      openRate:  parseFloat(pct(c.opens,  c.sent)),
      clickRate: parseFloat(pct(c.clicks, c.opens)),
    })),
  []);

  // Filter
  const filtered = useMemo(() => {
    let rows = enriched;
    if (statusFilter !== "All")
      rows = rows.filter((r) => r.status === statusFilter.toLowerCase());
    if (search.trim())
      rows = rows.filter((r) =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.tag.toLowerCase().includes(search.toLowerCase())
      );
    return rows;
  }, [enriched, statusFilter, search]);

  // Sort
  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sortKey] ?? "";
      const bv = b[sortKey] ?? "";
      if (typeof av === "number") return sortDir === "asc" ? av - bv : bv - av;
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [filtered, sortKey, sortDir]);

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const paginated  = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
    setPage(1);
  };

  const toggleRow = (id) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const toggleAll = () => {
    if (selected.size === paginated.length) setSelected(new Set());
    else setSelected(new Set(paginated.map((r) => r.id)));
  };

  const allChecked = paginated.length > 0 && selected.size === paginated.length;

  return (
    <div className="bg-white rounded-2xl border md:w-fit  border-slate-200 overflow-hidden">

      {/* ── Top bar ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 md:p-6 border-b border-slate-100">
        <div>
          <h2 className="text-[16px] font-bold text-slate-800 tracking-tight">
            Campaigns
          </h2>
          <p className="text-[12px] text-slate-400 mt-0.5 tracking-wide">
            {CAMPAIGNS.length} total · manage &amp; track all email campaigns
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search campaigns…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="pl-8 pr-3 py-1.5 text-[12.5px] bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition-all w-48 text-slate-700 placeholder:text-slate-300"
            />
          </div>

          {/* Filter icon */}
          <button className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer">
            <SlidersHorizontal size={14} className="text-slate-400" />
          </button>

          {/* New campaign */}
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold bg-violet-600 hover:bg-violet-700 text-white transition-colors cursor-pointer">
            <Send size={12} strokeWidth={2.5} />
            New Campaign
          </button>
        </div>
      </div>

      {/* ── Status filter pills ── */}
      <div className="flex items-center gap-1.5 px-5 md:px-6 py-3 border-b border-slate-100 overflow-x-auto">
        {STATUS_FILTERS.map((f) => {
          const active = statusFilter === f;
          return (
            <button
              key={f}
              onClick={() => { setStatus(f); setPage(1); }}
              className="px-3 py-1 rounded-full text-[11.5px] font-semibold border whitespace-nowrap transition-all duration-150 cursor-pointer"
              style={{
                background:  active ? "#7c3aed" : "transparent",
                borderColor: active ? "#7c3aed" : "#e2e8f0",
                color:       active ? "#fff"    : "#94a3b8",
              }}
            >
              {f}
            </button>
          );
        })}

        {/* Bulk action (shows when rows selected) */}
        {selected.size > 0 && (
          <span className="ml-auto text-[11.5px] text-violet-600 font-semibold flex items-center gap-1">
            {selected.size} selected
            <button
              onClick={() => setSelected(new Set())}
              className="text-slate-400 hover:text-red-400 ml-2 transition-colors cursor-pointer"
            >
              Clear
            </button>
          </span>
        )}
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60">
              {/* Checkbox */}
              <th className="pl-5 md:pl-6 pr-2 py-3 w-8">
                <input
                  type="checkbox"
                  checked={allChecked}
                  onChange={toggleAll}
                  className="rounded border-slate-300 accent-violet-600 cursor-pointer"
                />
              </th>

              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && handleSort(col.key)}
                  className={`
                    px-3 py-3 text-left text-[11px] font-semibold text-slate-400
                    uppercase tracking-widest whitespace-nowrap
                    ${col.sortable ? "cursor-pointer hover:text-slate-600 select-none" : ""}
                    ${col.key === "actions" ? "pr-5 md:pr-6" : ""}
                  `}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {col.sortable && (
                      <SortIcon col={col.key} sortKey={sortKey} sortDir={sortDir} />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-14 text-center">
                  <div className="flex flex-col items-center gap-2 text-slate-300">
                    <Search size={26} strokeWidth={1.5} />
                    <p className="text-[13px] font-medium">No campaigns match your search</p>
                  </div>
                </td>
              </tr>
            ) : (
              paginated.map((row) => {
                const isSelected = selected.has(row.id);
                return (
                  <tr
                    key={row.id}
                    className={`group transition-colors duration-100 ${
                      isSelected ? "bg-violet-50/60" : "hover:bg-slate-50/80"
                    }`}
                  >
                    {/* Checkbox */}
                    <td className="pl-5 md:pl-6 pr-2 py-3.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleRow(row.id)}
                        className="rounded border-slate-300 accent-violet-600 cursor-pointer"
                      />
                    </td>

                    {/* Campaign name */}
                    <td className="px-3 py-3.5 max-w-[220px]">
                      <p className="text-[13px] font-semibold text-slate-800 truncate leading-snug">
                        {row.name}
                      </p>
                      <TagPill tag={row.tag} />
                    </td>

                    {/* Status */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <StatusBadge status={row.status} />
                    </td>

                    {/* Audience */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Users size={11} className="text-slate-300" />
                        <span className="text-[12.5px] font-mono font-semibold text-slate-700">
                          {row.audience > 0 ? row.audience.toLocaleString() : "—"}
                        </span>
                      </div>
                    </td>

                    {/* Open rate */}
                    <td className="px-3 py-3.5">
                      {row.sent > 0 ? (
                        <MiniBar value={row.openRate} color="#0ea5e9" />
                      ) : (
                        <span className="text-[12px] text-slate-300 font-mono">—</span>
                      )}
                    </td>

                    {/* Click rate */}
                    <td className="px-3 py-3.5">
                      {row.opens > 0 ? (
                        <MiniBar value={row.clickRate} color="#10b981" />
                      ) : (
                        <span className="text-[12px] text-slate-300 font-mono">—</span>
                      )}
                    </td>

                    {/* Unsubscribes */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <span
                        className="text-[12.5px] font-mono font-semibold"
                        style={{ color: row.unsubscribes > 50 ? "#ef4444" : "#94a3b8" }}
                      >
                        {row.unsubscribes > 0 ? row.unsubscribes : "—"}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <span className="text-[12px] font-mono text-slate-400">
                        {row.sentAt}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-3 pr-5 md:pr-6 py-3.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          title="View report"
                          className="p-1.5 rounded-lg hover:bg-violet-50 hover:text-violet-600 text-slate-400 transition-colors cursor-pointer"
                        >
                          <ArrowUpRight size={13} strokeWidth={2} />
                        </button>
                        <button
                          title="More options"
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                        >
                          <MoreHorizontal size={13} strokeWidth={2} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ── Footer / Pagination ── */}
      <div className="flex items-center justify-between px-5 md:px-6 py-4 border-t border-slate-100 bg-slate-50/40">
        <p className="text-[11.5px] text-slate-400">
          Showing{" "}
          <span className="font-semibold text-slate-600">
            {Math.min((page - 1) * PAGE_SIZE + 1, sorted.length)}–
            {Math.min(page * PAGE_SIZE, sorted.length)}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-600">{sorted.length}</span>{" "}
          campaigns
        </p>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-1.5 rounded-lg border border-slate-200 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <ChevronLeft size={13} className="text-slate-500" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className="w-7 h-7 rounded-lg text-[12px] font-semibold border transition-all duration-150 cursor-pointer"
              style={{
                background:  page === p ? "#7c3aed" : "transparent",
                borderColor: page === p ? "#7c3aed" : "#e2e8f0",
                color:       page === p ? "#fff"    : "#94a3b8",
              }}
            >
              {p}
            </button>
          ))}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-1.5 rounded-lg border border-slate-200 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <ChevronRight size={13} className="text-slate-500" />
          </button>
        </div>
      </div>

    </div>
  );
}