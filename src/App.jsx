import { useState } from "react";
import {
  Bell,
  Bot,
  Brain,
  BriefcaseBusiness,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CirclePlay,
  Database,
  FileText,
  KeyRound,
  Library,
  Menu,
  Monitor,
  MoreVertical,
  Plus,
  Search,
  Shield,
  Upload,
  Workflow,
  X,
  Zap,
  Building2,
} from "lucide-react";

import aventisiaLogo from "./assets/aventisia-mark.png";

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Data Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const NAV_SECTIONS = [
  {
    label: "MY PROJECTS",
    items: [
      { icon: "smart_toy", label: "Agents" },
      { icon: "psychology", label: "AI Models" },
      { icon: "view_comfy", label: "Library" },
    ],
  },
  {
    label: "ORCHESTRATOR",
    items: [
      { icon: "publish", label: "Published" },
      { icon: "computer", label: "Machines" },
      { icon: "menu", label: "Queues" },
      { icon: "bolt", label: "Triggers" },
      { icon: "work", label: "Jobs" },
      { icon: "play_circle", label: "Executions" },
      { icon: "security", label: "Vault" },
      { icon: "database", label: "Knowledge Base", active: true },
      { icon: "vpn_key", label: "Key Store" },
    ],
  },
  {
    label: "ADMIN",
    items: [
      { icon: "badge", label: "Tenant" },
      { icon: "hub", label: "Integrations" },
    ],
  },
];

const MOCK_CARDS = [
  { id: 1, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", date: "14/07/2025" },
  { id: 2, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", date: "14/07/2025" },
  { id: 3, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", date: "14/07/2025" },
  { id: 4, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", date: "14/07/2025" },
  { id: 5, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", date: "14/07/2025" },
  { id: 6, title: "Test", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy", date: "14/07/2025" },
];

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Icon helper (Google Material Symbols) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const ICONS = {
  add: Plus,
  badge: Building2,
  bolt: Zap,
  computer: Monitor,
  chevron_left: ChevronLeft,
  chevron_right: ChevronRight,
  close: X,
  database: Database,
  description: FileText,
  expand_more: ChevronDown,
  hub: Workflow,
  keyboard_double_arrow_left: ChevronsLeft,
  keyboard_double_arrow_right: ChevronsRight,
  menu: Menu,
  more_vert: MoreVertical,
  notifications: Bell,
  play_circle: CirclePlay,
  publish: Upload,
  psychology: Brain,
  search: Search,
  security: Shield,
  smart_toy: Bot,
  view_comfy: Library,
  vpn_key: KeyRound,
  work: BriefcaseBusiness,
};

function Icon({ name, className = "", style = {} }) {
  const Component = ICONS[name] ?? Search;
  const size =
    typeof style.fontSize === "number"
      ? style.fontSize
      : Number.parseInt(style.fontSize, 10) || 18;
  const { fontSize, ...svgStyle } = style;

  return <Component className={className} size={size} strokeWidth={2} style={svgStyle} />;
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ TopNavBar Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function TopNavBar() {
  return (
    <header
      className="flex justify-between items-center h-12 px-4 w-full fixed top-0 z-50"
      style={{ background: "#1E1B4B" }}
    >
      {/* Left */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          <div
            className="relative w-7 h-7 flex items-center justify-center overflow-hidden rounded-sm"
            aria-hidden="true"
          >
            <img
              src={aventisiaLogo}
              alt="Aventisia logo"
              className="w-6 h-6 object-contain"
            />
          </div>
          <span className="text-white font-bold text-base tracking-tight">Worcspace</span>
        </div>
        <div
          className="flex items-center gap-2 rounded px-3 py-1 cursor-pointer border"
          style={{ background: "rgba(99,102,241,0.15)", borderColor: "rgba(255,255,255,0.1)" }}
        >
          <span className="text-xs font-medium" style={{ color: "#C7D2FE" }}>Workspace 1</span>
          <Icon name="expand_more" className="text-indigo-300" />
        </div>
      </div>

      {/* Search */}
      <div
        className="flex items-center rounded px-3 py-1 w-64 border"
        style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.06)" }}
      >
        <Icon name="search" className="mr-2" style={{ color: "#A5B4FC" }} />
        <input
          className="bg-transparent border-none text-xs text-white focus:outline-none w-full placeholder-indigo-300/50"
          placeholder="Search..."
          style={{ color: "white" }}
        />
        <span className="text-xs font-mono" style={{ color: "rgba(165,180,252,0.5)" }}>Ctrl K</span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <button className="p-1.5 text-white/60 hover:text-white transition">
          <Icon name="notifications" />
        </button>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border text-white"
          style={{ background: "#818CF8", borderColor: "rgba(255,255,255,0.2)" }}
        >
          GK
        </div>
      </div>
    </header>
  );
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ SideNavBar Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function SideNavBar() {
  return (
    <aside
      className="w-56 flex flex-col overflow-y-auto border-r"
      style={{ background: "#F9FAFB", borderColor: "#E5E7EB", minHeight: "100%" }}
    >
      <div className="py-4 px-4 space-y-1">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mb-2">
            <p
              className="text-[10px] font-bold uppercase tracking-widest mb-2 mt-4 first:mt-0 px-2"
              style={{ color: "#9CA3AF" }}
            >
              {section.label}
            </p>
            <nav className="space-y-0.5">
              {section.items.map((item) =>
                item.active ? (
                  <a
                    key={item.label}
                    href="#"
                    className="flex items-center gap-3 px-3 py-1.5 rounded-lg border-l-2 transition-colors"
                    style={{
                      background: "#EEF2FF",
                      color: "#4338CA",
                      borderLeftColor: "#4F46E5",
                    }}
                  >
                    <Icon name={item.icon} />
                    <span className="text-xs font-semibold">{item.label}</span>
                  </a>
                ) : (
                  <a
                    key={item.label}
                    href="#"
                    className="flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                    style={{ color: "#4B5563" }}
                  >
                    <Icon name={item.icon} />
                    <span className="text-xs font-medium">{item.label}</span>
                  </a>
                )
              )}
            </nav>
          </div>
        ))}
      </div>
    </aside>
  );
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ KnowledgeBaseCard Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function KnowledgeBaseCard({ title, description, date }) {
  return (
    <div
      className="bg-white border rounded-lg p-5 flex flex-col h-44 group transition-all cursor-pointer"
      style={{ borderColor: "#F3F4F6", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(79,70,229,0.4)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#F3F4F6")}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-sm" style={{ color: "#111827" }}>{title}</h3>
        <button className="text-gray-400 hover:text-gray-600 transition p-0.5 rounded">
          <Icon name="more_vert" />
        </button>
      </div>
      <p className="text-xs flex-grow leading-relaxed" style={{ color: "#6B7280" }}>
        {description}
      </p>
      <div className="mt-3 pt-3 border-t flex items-center justify-between" style={{ borderColor: "#F9FAFB" }}>
        <span className="text-[10px] font-medium uppercase tracking-tight" style={{ color: "#9CA3AF" }}>
          Created On: {date}
        </span>
      </div>
    </div>
  );
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ EmptyState Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function EmptyState() {
  return (
    <div
      className="w-full border rounded-xl flex flex-col items-center justify-center py-24"
      style={{ background: "#F9FAFB", borderColor: "#E5E7EB" }}
    >
      <div className="relative w-24 h-24 mb-4">
        <Icon name="description" className="text-gray-300" style={{ fontSize: 80 }} />
        <Icon
          name="description"
          className="text-gray-300 absolute -bottom-2 -right-4"
          style={{ fontSize: 56 }}
        />
      </div>
      <p className="font-medium" style={{ color: "#6B7280" }}>No Knowledge Bases Found</p>
    </div>
  );
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ CreateModal Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function CreateModal({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    vectorStore: "Qdrant",
    embeddingModel: "text-embedding-ada-002",
  });

  const handleCreate = () => {
    if (!form.name.trim()) {
      alert("Name is required.");
      return;
    }
    alert(`Knowledge Base "${form.name}" created!`);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-60"
        style={{ background: "rgba(15,23,42,0.45)", zIndex: 60 }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="fixed top-0 right-0 h-full flex flex-col bg-white shadow-2xl"
        style={{ width: 460, zIndex: 70 }}
      >
        {/* Header */}
        <div className="p-6 border-b" style={{ borderColor: "#F1F5F9" }}>
          <div className="flex justify-between items-start mb-1">
            <h2 className="text-base font-bold" style={{ color: "#0F172A" }}>
              Create New Knowledge Base
            </h2>
            <button
              onClick={onClose}
              className="p-1 rounded hover:bg-gray-100 transition"
              style={{ color: "#94A3B8" }}
            >
              <Icon name="close" />
            </button>
          </div>
          <p className="text-xs" style={{ color: "#64748B" }}>
            Best for quick answers from documents, websites and text files.
          </p>
        </div>

        {/* Body */}
        <div className="flex-1 p-6 space-y-5 overflow-y-auto">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>
              Name (Cannot be edited later)<span style={{ color: "#EF4444" }}>*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              className="w-full border rounded-lg px-3 py-2 text-xs placeholder-gray-300 focus:outline-none focus:ring-1 transition"
              style={{ borderColor: "#E2E8F0", color: "#0F172A" }}
              onFocus={(e) => {
                e.target.style.borderColor = "#4F46E5";
                e.target.style.boxShadow = "0 0 0 1px #4F46E5";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#E2E8F0";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>
              Description
            </label>
            <textarea
              rows={5}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Description"
              className="w-full border rounded-lg px-3 py-2 text-xs placeholder-gray-300 focus:outline-none resize-none transition"
              style={{ borderColor: "#E2E8F0", color: "#0F172A" }}
              onFocus={(e) => {
                e.target.style.borderColor = "#4F46E5";
                e.target.style.boxShadow = "0 0 0 1px #4F46E5";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#E2E8F0";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Vector Store */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>
              Vector Store<span style={{ color: "#EF4444" }}>*</span>
            </label>
            <div className="relative">
              <select
                value={form.vectorStore}
                onChange={(e) => setForm({ ...form, vectorStore: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-xs appearance-none bg-white focus:outline-none cursor-pointer"
                style={{ borderColor: "#E2E8F0", color: "#0F172A" }}
              >
                <option>Qdrant</option>
                <option>Pinecone</option>
                <option>Weaviate</option>
              </select>
              <Icon name="expand_more" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
            </div>
          </div>

          {/* Embedding Model */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>
              LLM Embedding Model<span style={{ color: "#EF4444" }}>*</span>
            </label>
            <div className="relative">
              <select
                value={form.embeddingModel}
                onChange={(e) => setForm({ ...form, embeddingModel: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-xs appearance-none bg-white focus:outline-none cursor-pointer"
                style={{ borderColor: "#E2E8F0", color: "#0F172A" }}
              >
                <option>text-embedding-ada-002</option>
                <option>text-embedding-3-small</option>
                <option>text-embedding-3-large</option>
              </select>
              <Icon name="expand_more" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex justify-end" style={{ borderColor: "#F1F5F9" }}>
          <button
            onClick={handleCreate}
            className="px-8 py-2 rounded-lg text-xs font-bold text-white shadow-sm transition"
            style={{ background: "#4F46E5" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#4338CA")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#4F46E5")}
          >
            Create
          </button>
        </div>
      </div>
    </>
  );
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Pagination Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function Pagination({ total, rowsPerPage, page, onPageChange, onRowsChange }) {
  const totalPages = Math.ceil(total / rowsPerPage);

  return (
    <footer
      className="h-14 border-t flex items-center justify-between px-8 bg-white flex-shrink-0"
      style={{ borderColor: "#F3F4F6" }}
    >
      <span className="text-xs font-semibold" style={{ color: "#111827" }}>
        {total} {total === 1 ? "row" : "rows"}
      </span>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: "#6B7280" }}>Rows per page</span>
          <div
            className="flex items-center border rounded px-2 py-1 gap-3 cursor-pointer"
            style={{ borderColor: "#E5E7EB" }}
          >
            <span className="text-xs" style={{ color: "#111827" }}>{rowsPerPage}</span>
            <Icon name="expand_more" className="text-gray-400" style={{ fontSize: 14 }} />
          </div>
        </div>

        <div className="h-4 w-px" style={{ background: "#E5E7EB" }} />

        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold" style={{ color: "#111827" }}>
            page {page} of {totalPages || 1}
          </span>
          <div className="flex items-center gap-1">
            {[
              { icon: "keyboard_double_arrow_left", action: () => onPageChange(1) },
              { icon: "chevron_left", action: () => onPageChange(Math.max(1, page - 1)) },
              { icon: "chevron_right", action: () => onPageChange(Math.min(totalPages, page + 1)) },
              { icon: "keyboard_double_arrow_right", action: () => onPageChange(totalPages) },
            ].map(({ icon, action }) => (
              <button
                key={icon}
                onClick={action}
                disabled={totalPages <= 1}
                className="w-7 h-7 flex items-center justify-center rounded border transition"
                style={{
                  borderColor: "#E5E7EB",
                  color: totalPages <= 1 ? "#D1D5DB" : "#6B7280",
                  cursor: totalPages <= 1 ? "not-allowed" : "pointer",
                }}
              >
                <Icon name={icon} style={{ fontSize: 14 }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Main App Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [cards] = useState(MOCK_CARDS);
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  return (
    <>
      <div className="flex flex-col h-screen overflow-hidden" style={{ fontFamily: "Inter, sans-serif" }}>
        <TopNavBar />

        <div className="flex flex-1 overflow-hidden" style={{ paddingTop: 48 }}>
          <SideNavBar />

          {/* Main Content */}
          <main className="flex-1 flex flex-col min-w-0 bg-white">
            {/* Page Header */}
            <div className="flex items-center justify-between px-8 py-5 flex-shrink-0">
              <h1 className="text-xl font-bold" style={{ color: "#111827", fontFamily: "Inter, sans-serif" }}>
                Knowledge Base
              </h1>
              <div className="flex items-center gap-3">
                {cards.length > 0 && (
                  <div className="relative w-60">
                    <span
                      className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      style={{ fontSize: 16 }}
                    >
                      search
                    </span>
                    <input
                      type="text"
                      placeholder="Search..."
                      className="w-full border rounded-md py-1.5 pl-9 pr-4 text-xs focus:outline-none focus:ring-1 transition"
                      style={{ borderColor: "#E5E7EB" }}
                    />
                  </div>
                )}
                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs font-semibold text-white transition shadow-sm"
                  style={{ background: "#4F46E5" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#4338CA")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#4F46E5")}
                >
                  <Icon name="add" className="text-white" style={{ fontSize: 16 }} />
                  <span>Create New</span>
                </button>
              </div>
            </div>

            {/* Card Grid / Empty State */}
            <div className="flex-1 overflow-y-auto px-8 pb-6">
              {cards.length === 0 ? (
                <EmptyState />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {cards.map((card) => (
                    <KnowledgeBaseCard key={card.id} {...card} />
                  ))}
                </div>
              )}
            </div>

            {/* Pagination */}
            <Pagination
              total={cards.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={setPage}
            />
          </main>
        </div>

        {/* Modal */}
        {showModal && <CreateModal onClose={() => setShowModal(false)} />}
      </div>
    </>
  );
}
