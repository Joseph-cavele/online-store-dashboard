

import { useState } from "react";
import {
  Mail, MousePointerClick, UserX, AlertCircle,
  CheckCircle2, Send, Eye, RefreshCw, ChevronRight
} from "lucide-react";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const ACTIVITIES = [
  {
    id: 1,
    type: "sent",
    subject: "Q2 Product Update Newsletter",
    recipient: "All Subscribers",
    count: 12480,
    time: "2 min ago",
    status: "delivered",
  },
  {
    id: 2,
    type: "open",
    subject: "Welcome to Mailframe 🎉",
    recipient: "jamie.brooks@outlook.com",
    count: null,
    time: "8 min ago",
    status: "opened",
  },
  {
    id: 3,
    type: "click",
    subject: "Flash Sale — 40% Off Ends Tonight",
    recipient: "priya.mehta@gmail.com",
    count: null,
    time: "15 min ago",
    status: "clicked",
  },
  {
    id: 4,
    type: "bounce",
    subject: "May Monthly Digest",
    recipient: "noreply@deadinbox.net",
    count: null,
    time: "34 min ago",
    status: "bounced",
  },
  {
    id: 5,
    type: "sent",
    subject: "Your Invoice #4821 is Ready",
    recipient: "Billing Segment",
    count: 3204,
    time: "1 hr ago",
    status: "delivered",
  },
  {
    id: 6,
    type: "unsubscribe",
    subject: "Weekly Tips & Tricks",
    recipient: "marco.silva@yahoo.com",
    count: null,
    time: "2 hr ago",
    status: "unsubscribed",
  },
  {
    id: 7,
    type: "open",
    subject: "Flash Sale — 40% Off Ends Tonight",
    recipient: "chloe.tan@icloud.com",
    count: null,
    time: "2 hr ago",
    status: "opened",
  },
  {
    id: 8,
    type: "click",
    subject: "Q2 Product Update Newsletter",
    recipient: "dev.kaur@proton.me",
    count: null,
    time: "3 hr ago",
    status: "clicked",
  },
  {
    id: 9,
    type: "sent",
    subject: "Re-engagement: We Miss You",
    recipient: "Inactive Segment",
    count: 8910,
    time: "5 hr ago",
    status: "delivered",
  },
  {
    id: 10,
    type: "bounce",
    subject: "Q2 Product Update Newsletter",
    recipient: "old.address@retired.io",
    count: null,
    time: "6 hr ago",
    status: "bounced",
  },
];

// ─── Config maps ──────────────────────────────────────────────────────────────

const TYPE_CONFIG = {
  sent: {
    icon: Send,
    iconColor: "#7c3aed",
    bg: "#7c3aed18",
    badge: "Sent",
    badgeColor: "#7c3aed",
    badgeBg: "#7c3aed15",
  },
  open: {
    icon: Eye,
    iconColor: "#0ea5e9",
    bg: "#0ea5e918",
    badge: "Opened",
    badgeColor: "#0ea5e9",
    badgeBg: "#0ea5e915",
  },
  click: {
    icon: MousePointerClick,
    iconColor: "#10b981",
    bg: "#10b98118",
    badge: "Clicked",
    badgeColor: "#10b981",
    badgeBg: "#10b98115",
  },
  bounce: {
    icon: AlertCircle,
    iconColor: "#f59e0b",
    bg: "#f59e0b18",
    badge: "Bounced",
    badgeColor: "#f59e0b",
    badgeBg: "#f59e0b15",
  },
  unsubscribe: {
    icon: UserX,
    iconColor: "#ef4444",
    bg: "#ef444418",
    badge: "Unsubscribed",
    badgeColor: "#ef4444",
    badgeBg: "#ef444415",
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1 rounded-full text-[11.5px] font-semibold border transition-all duration-150 cursor-pointer"
      style={{
        background: active ? "#7c3aed" : "transparent",
        borderColor: active ? "#7c3aed" : "#e2e8f0",
        color: active ? "#fff" : "#94a3b8",
      }}
    >
      {label}
    </button>
  );
}

function ActivityRow({ item }) {
  const cfg = TYPE_CONFIG[item.type];
  const Icon = cfg.icon;

  return (
    <div className="flex items-center gap-3 py-3 px-1 group hover:bg-slate-50 rounded-xl transition-colors duration-100 cursor-pointer">

      {/* Icon */}
      <div
        className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
        style={{ background: cfg.bg }}
      >
        <Icon size={15} color={cfg.iconColor} strokeWidth={2} />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-semibold text-slate-800 truncate leading-snug">
          {item.subject}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <Mail size={10} className="text-slate-300 shrink-0" />
          <p className="text-[11.5px] text-slate-400 truncate font-mono">
            {item.recipient}
          </p>
          {item.count && (
            <>
              <span className="text-slate-200 text-[10px]">·</span>
              <span className="text-[11px] text-slate-400 font-mono">
                {item.count.toLocaleString()} recipients
              </span>
            </>
          )}
        </div>
      </div>

      {/* Badge + time */}
      <div className="flex flex-col items-end gap-1 shrink-0">
        <span
          className="text-[10.5px] font-bold px-2 py-0.5 rounded-full"
          style={{ color: cfg.badgeColor, background: cfg.badgeBg }}
        >
          {cfg.badge}
        </span>
        <span className="text-[11px] text-slate-400 font-mono">{item.time}</span>
      </div>

      {/* Chevron (hover only) */}
      <ChevronRight
        size={13}
        className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
      />
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const FILTERS = ["All", "Sent", "Opened", "Clicked", "Bounced", "Unsubscribed"];

const FILTER_TYPE_MAP = {
  All: null,
  Sent: "sent",
  Opened: "open",
  Clicked: "click",
  Bounced: "bounce",
  Unsubscribed: "unsubscribe",
};

export function RecentActivity() {
  const [filter, setFilter] = useState("All");

  const filtered =
    FILTER_TYPE_MAP[filter] === null
      ? ACTIVITIES
      : ACTIVITIES.filter((a) => a.type === FILTER_TYPE_MAP[filter]);

  return (
    <div className="bg-white rounded-2xl border md:h-[600px]  overflow-hidden border-slate-200 p-5 md:p-6">

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h2 className="text-[16px] font-bold text-slate-800 tracking-tight">
            Recent Activity
          </h2>
          <p className="text-[12px] text-slate-400 mt-0.5 tracking-wide">
            Live event feed · all campaigns
          </p>
        </div>
        <button className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-400 hover:text-violet-600 transition-colors duration-150 cursor-pointer">
          <RefreshCw size={12} strokeWidth={2.5} />
          Refresh
        </button>
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-1.5 flex-wrap mb-4">
        {FILTERS.map((f) => (
          <FilterPill
            key={f}
            label={f}
            active={filter === f}
            onClick={() => setFilter(f)}
          />
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-slate-100 mb-2" />

      {/* Activity list */}
      <div className="divide-y divide-slate-50">
        {filtered.length === 0 ? (
          <div className="py-10 flex flex-col items-center gap-2 text-slate-300">
            <CheckCircle2 size={28} strokeWidth={1.5} />
            <p className="text-[13px] font-medium">No activity for this filter</p>
          </div>
        ) : (
          filtered.map((item) => <ActivityRow key={item.id} item={item} />)
        )}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <p className="text-[11.5px] text-slate-400">
          Showing{" "}
          <span className="font-semibold text-slate-600">{filtered.length}</span>{" "}
          of{" "}
          <span className="font-semibold text-slate-600">{ACTIVITIES.length}</span>{" "}
          events
        </p>
        <button className="text-[12px] font-semibold text-violet-500 hover:text-violet-700 transition-colors duration-150 cursor-pointer flex items-center gap-1">
          View all
          <ChevronRight size={12} strokeWidth={2.5} />
        </button>
      </div>

    </div>
  );
}