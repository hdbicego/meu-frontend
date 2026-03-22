/**
 * OMNIX — Lead Intelligence Platform
 * Dependências: react, lucide-react
 * npm install lucide-react
 *
 * Uso:
 *   import OmnixDashboard from "./OmnixDashboard";
 *   export default function App() { return <OmnixDashboard />; }
 */

import { useState, useEffect, useCallback } from "react";
import {
  LayoutDashboard,
  Search,
  Settings,
  Package2,
  Database,
  ChevronDown,
  TrendingUp,
  Target,
  Eye,
  AlertTriangle,
  Zap,
  Bell,
  ArrowUpRight,
  ChevronRight,
  Activity,
  Shield,
  Cpu,
  Menu,
  X,
  BarChart2,
  Layers,
  RefreshCw,
} from "lucide-react";

// ─── TOKENS ────────────────────────────────────────────────────────────────────

const T = {
  bg:           "var(--ox-bg)",
  sidebar:      "var(--ox-sidebar)",
  surface:      "var(--ox-surface)",
  surfaceHover: "var(--ox-surface-hover)",
  border:       "var(--ox-border)",
  borderBright: "var(--ox-border-bright)",
  blue:         "var(--ox-blue)",
  blueGlow:     "var(--ox-blue-glow)",
  blueDim:      "var(--ox-blue-dim)",
  green:        "var(--ox-green)",
  textPrimary:  "var(--ox-text-primary)",
  textMuted:    "var(--ox-text-muted)",
  textDim:      "var(--ox-text-dim)",
  amber:        "var(--ox-amber)",
  red:          "var(--ox-red)",
};

// ─── DADOS ─────────────────────────────────────────────────────────────────────

const LEADS = [
  { id: 1,  empresa: "Grupo Atenas Alimentos",  setor: "Agronegócio",       score: 94, tier: 1, delta: "+8"  },
  { id: 2,  empresa: "RM Construtora LTDA",      setor: "Construção Civil",  score: 88, tier: 1, delta: "+3"  },
  { id: 3,  empresa: "Farmácias Bom Preço",      setor: "Varejo / Farmácias",score: 83, tier: 1, delta: "+12" },
  { id: 4,  empresa: "Transpanorama Logística",  setor: "Transporte e Log.", score: 76, tier: 2, delta: "+5"  },
  { id: 5,  empresa: "TechEduca Cursos S.A.",    setor: "Educação",          score: 71, tier: 2, delta: "-2"  },
  { id: 6,  empresa: "Agroposta Insumos",        setor: "Agronegócio",       score: 68, tier: 2, delta: "+1"  },
  { id: 7,  empresa: "MedCenter Saúde S.A.",     setor: "Saúde",             score: 61, tier: 2, delta: "+4"  },
  { id: 8,  empresa: "Uniflex Têxtil Ind.",      setor: "Ind. Têxtil",       score: 54, tier: 3, delta: "-6"  },
  { id: 9,  empresa: "Horizonte Imóveis",        setor: "Imobiliário",       score: 47, tier: 3, delta: "0"   },
  { id: 10, empresa: "Sabor do Cerrado LTDA",    setor: "Alimentício",       score: 39, tier: 3, delta: "-3"  },
];

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard",         icon: LayoutDashboard },
  { id: "leads",     label: "Busca de Leads",    icon: Search           },
  { id: "produtos",  label: "Config. Produtos",  icon: Package2         },
  { id: "settings",  label: "Configurações",     icon: Settings         },
];

const PERFIS = [
  "Vendedor de ERP",
  "Vendedor Cloud",
  "Executivo de Conta",
  "Gerente Comercial",
];

const TIER_CFG = {
  1: { label: "TIER 1", bg: "#2D0A0A", color: "#FCA5A5", border: "#7F1D1D", dot: "#EF4444" },
  2: { label: "TIER 2", bg: "#1C1A06", color: "#FCD34D", border: "#713F12", dot: "#F59E0B" },
  3: { label: "TIER 3", bg: "#0A1020", color: "#93C5FD", border: "#1E3A8A", dot: "#3B82F6" },
};

// ─── HELPERS ───────────────────────────────────────────────────────────────────

function scoreColor(s) {
  if (s >= 80) return "#10B981";
  if (s >= 60) return "#3B82F6";
  if (s >= 40) return "#F59E0B";
  return "#EF4444";
}

function initials(name) {
  return name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

// ─── ESTILOS GLOBAIS (CSS-in-JS com media queries reais) ─────────────────────

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Sora:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ox-bg:            #05081A;
    --ox-sidebar:       #080C1E;
    --ox-surface:       #0D1530;
    --ox-surface-hover: #111A38;
    --ox-border:        #1A2540;
    --ox-border-bright: #243560;
    --ox-blue:          #2563EB;
    --ox-blue-glow:     #3B82F6;
    --ox-blue-dim:      #1D3A8A;
    --ox-green:         #10B981;
    --ox-text-primary:  #E2E8F0;
    --ox-text-muted:    #64748B;
    --ox-text-dim:      #334155;
    --ox-amber:         #F59E0B;
    --ox-red:           #EF4444;
    --ox-font:          'Sora', system-ui, sans-serif;
    --ox-mono:          'IBM Plex Mono', monospace;
    --ox-sidebar-w:     220px;
    --ox-header-h:      54px;
    --ox-radius:        10px;
    --ox-radius-sm:     6px;
  }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar         { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track   { background: transparent; }
  ::-webkit-scrollbar-thumb   { background: var(--ox-border); border-radius: 4px; }

  /* ── Base ── */
  .ox-root {
    display: flex;
    height: 100svh;
    background: var(--ox-bg);
    color: var(--ox-text-primary);
    font-family: var(--ox-font);
    font-size: 14px;
    line-height: 1.5;
    overflow: hidden;
    position: relative;
  }

  /* ── Overlay (mobile sidebar) ── */
  .ox-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.6);
    z-index: 40;
    backdrop-filter: blur(2px);
  }
  .ox-overlay.open { display: block; }

  /* ── Sidebar ── */
  .ox-sidebar {
    width: var(--ox-sidebar-w);
    background: var(--ox-sidebar);
    border-right: 1px solid var(--ox-border);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    z-index: 50;
    transition: transform .25s ease;
  }

  .ox-sidebar-logo {
    padding: 20px 16px 16px;
    border-bottom: 1px solid var(--ox-border);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .ox-logo-icon {
    width: 30px;
    height: 30px;
    min-width: 30px;
    border-radius: 7px;
    background: var(--ox-blue);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .ox-nav { flex: 1; padding: 10px 8px; overflow-y: auto; }

  .ox-nav-section {
    font-size: 9px;
    color: var(--ox-text-dim);
    letter-spacing: .12em;
    text-transform: uppercase;
    padding: 4px 10px 8px;
  }

  .ox-nav-btn {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 10px;
    border-radius: var(--ox-radius-sm);
    border: none;
    cursor: pointer;
    background: transparent;
    color: var(--ox-text-muted);
    font-size: 13px;
    font-family: var(--ox-font);
    font-weight: 400;
    text-align: left;
    margin-bottom: 2px;
    transition: background .12s, color .12s;
    white-space: nowrap;
    overflow: hidden;
  }
  .ox-nav-btn:hover  { background: var(--ox-surface); color: var(--ox-text-primary); }
  .ox-nav-btn.active { background: rgba(37,99,235,.15); color: var(--ox-blue-glow); font-weight: 500; }
  .ox-nav-arrow      { margin-left: auto; flex-shrink: 0; }

  .ox-sidebar-footer {
    padding: 10px 8px;
    border-top: 1px solid var(--ox-border);
  }
  .ox-user-row {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 7px 10px;
    border-radius: var(--ox-radius-sm);
  }
  .ox-avatar {
    width: 28px;
    height: 28px;
    min-width: 28px;
    border-radius: 50%;
    background: var(--ox-blue-dim);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 600;
    color: var(--ox-blue-glow);
  }

  /* ── Main wrapper ── */
  .ox-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
  }

  /* ── Header ── */
  .ox-header {
    height: var(--ox-header-h);
    background: var(--ox-sidebar);
    border-bottom: 1px solid var(--ox-border);
    padding: 0 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .ox-header-title  { font-size: 13px; font-weight: 600; }
  .ox-header-sub    { font-size: 10px; color: var(--ox-text-muted); }
  .ox-header-spacer { flex: 1; min-width: 0; }

  .ox-badge-db {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: var(--ox-radius-sm);
    background: rgba(16,185,129,.08);
    border: 1px solid rgba(16,185,129,.2);
    font-size: 10px;
    color: var(--ox-green);
    font-weight: 500;
    white-space: nowrap;
  }
  .ox-pulse {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--ox-green);
    animation: ox-pulse 2s infinite;
  }

  .ox-perfil-wrap { position: relative; }
  .ox-perfil-btn {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 5px 11px;
    border-radius: var(--ox-radius-sm);
    background: var(--ox-surface);
    border: 1px solid var(--ox-border);
    cursor: pointer;
    color: var(--ox-text-primary);
    font-size: 11px;
    font-family: var(--ox-font);
    font-weight: 500;
    white-space: nowrap;
    transition: border-color .12s;
  }
  .ox-perfil-btn:hover { border-color: var(--ox-border-bright); }

  .ox-dropdown {
    position: absolute;
    top: calc(100% + 6px);
    right: 0;
    min-width: 200px;
    background: #0F1528;
    border: 1px solid var(--ox-border);
    border-radius: 8px;
    overflow: hidden;
    z-index: 100;
    box-shadow: 0 8px 32px rgba(0,0,0,.5);
  }
  .ox-dropdown-item {
    width: 100%;
    padding: 8px 14px;
    text-align: left;
    border: none;
    background: transparent;
    color: var(--ox-text-muted);
    font-size: 12px;
    font-family: var(--ox-font);
    cursor: pointer;
    transition: background .1s, color .1s;
  }
  .ox-dropdown-item:hover  { background: var(--ox-surface); color: var(--ox-text-primary); }
  .ox-dropdown-item.active { background: rgba(37,99,235,.12); color: var(--ox-blue-glow); }

  .ox-icon-btn {
    width: 32px;
    height: 32px;
    border-radius: var(--ox-radius-sm);
    background: var(--ox-surface);
    border: 1px solid var(--ox-border);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: border-color .12s;
  }
  .ox-icon-btn:hover { border-color: var(--ox-border-bright); }

  /* ── Content ── */
  .ox-content {
    flex: 1;
    overflow-y: auto;
    padding: 20px 16px;
  }

  /* ── Section header ── */
  .ox-section-label {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
  }
  .ox-section-label span {
    font-size: 10px;
    color: var(--ox-text-muted);
    letter-spacing: .1em;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .ox-divider { flex: 1; height: 1px; background: var(--ox-border); }

  /* ── Stat cards ── */
  .ox-cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 12px;
    margin-bottom: 20px;
  }
  .ox-stat-card {
    background: var(--ox-surface);
    border: 1px solid var(--ox-border);
    border-radius: var(--ox-radius);
    padding: 16px 18px;
    position: relative;
    overflow: hidden;
  }
  .ox-stat-stripe {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
  }
  .ox-stat-label {
    font-size: 10px;
    color: var(--ox-text-muted);
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  .ox-stat-value {
    font-size: 28px;
    font-weight: 700;
    font-family: var(--ox-mono);
    margin: 6px 0 3px;
    line-height: 1;
  }
  .ox-stat-sub { font-size: 11px; }
  .ox-stat-icon {
    position: absolute;
    top: 14px; right: 14px;
    width: 32px; height: 32px;
    border-radius: 7px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* ── Table panel ── */
  .ox-table-panel {
    background: var(--ox-surface);
    border: 1px solid var(--ox-border);
    border-radius: var(--ox-radius);
    overflow: hidden;
  }
  .ox-table-topbar {
    padding: 12px 16px;
    border-bottom: 1px solid var(--ox-border);
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    row-gap: 4px;
  }
  .ox-table-topbar-title { font-size: 12px; font-weight: 600; flex: 1; min-width: 0; }
  .ox-table-topbar-meta  { font-size: 10px; color: var(--ox-text-muted); white-space: nowrap; }

  .ox-table-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }

  .ox-table {
    width: 100%;
    border-collapse: collapse;
    min-width: 600px;
  }
  .ox-table th {
    padding: 9px 12px;
    font-size: 9px;
    font-weight: 600;
    color: var(--ox-text-muted);
    letter-spacing: .1em;
    text-transform: uppercase;
    border-bottom: 1px solid var(--ox-border);
    text-align: left;
    white-space: nowrap;
    background: var(--ox-surface);
  }
  .ox-table td {
    padding: 10px 12px;
    border-bottom: 1px solid rgba(26,37,64,.6);
    vertical-align: middle;
  }
  .ox-table tbody tr:last-child td { border-bottom: none; }
  .ox-table tbody tr { transition: background .1s; }
  .ox-table tbody tr:hover td { background: var(--ox-surface-hover); }

  .ox-row-num   { font-family: monospace; font-size: 11px; color: var(--ox-text-dim); }
  .ox-company   { display: flex; align-items: center; gap: 8px; }
  .ox-dot       { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
  .ox-company-name { font-size: 12px; font-weight: 500; white-space: nowrap; }
  .ox-setor-txt { font-size: 11px; color: var(--ox-text-muted); white-space: nowrap; }

  .ox-score-wrap { display: flex; align-items: center; gap: 8px; }
  .ox-score-track {
    flex: 1;
    height: 3px;
    background: var(--ox-border);
    border-radius: 9999px;
    overflow: hidden;
    min-width: 60px;
  }
  .ox-score-fill { height: 100%; border-radius: 9999px; }
  .ox-score-num  { font-family: var(--ox-mono); font-size: 11px; font-weight: 600; min-width: 22px; text-align: right; }

  .ox-tier-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 10px;
    font-family: var(--ox-mono);
    font-weight: 700;
    letter-spacing: .05em;
    white-space: nowrap;
  }
  .ox-tier-dot { width: 4px; height: 4px; border-radius: 50%; flex-shrink: 0; }

  .ox-delta { font-family: var(--ox-mono); font-size: 11px; font-weight: 600; }

  .ox-action-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 5px 10px;
    border-radius: var(--ox-radius-sm);
    border: 1px solid var(--ox-border-bright);
    background: rgba(37,99,235,.08);
    color: var(--ox-blue-glow);
    font-size: 10px;
    font-weight: 500;
    font-family: var(--ox-font);
    cursor: pointer;
    white-space: nowrap;
    transition: background .12s, border-color .12s, color .12s;
  }
  .ox-action-btn:hover   { background: rgba(37,99,235,.18); border-color: rgba(59,130,246,.5); }
  .ox-action-btn.pitched { border-color: rgba(16,185,129,.4); background: rgba(16,185,129,.08); color: var(--ox-green); }

  .ox-table-footer {
    padding: 9px 16px;
    border-top: 1px solid var(--ox-border);
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
    row-gap: 4px;
  }
  .ox-legend     { display: flex; align-items: center; gap: 5px; font-size: 10px; color: var(--ox-text-muted); }
  .ox-legend-dot { width: 6px; height: 6px; border-radius: 50%; }
  .ox-footer-meta { margin-left: auto; font-size: 9px; color: var(--ox-text-dim); white-space: nowrap; }

  /* ── Placeholder pages ── */
  .ox-placeholder {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: var(--ox-text-dim);
    padding: 40px 16px;
  }
  .ox-placeholder h2 { font-size: 18px; font-weight: 500; color: var(--ox-text-muted); }
  .ox-placeholder p  { font-size: 13px; }

  /* ── Animations ── */
  @keyframes ox-pulse { 0%,100%{opacity:1} 50%{opacity:.3} }
  @keyframes ox-fadein { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:none} }
  .ox-fadein { animation: ox-fadein .25s ease both; }

  /* ─────────────────────────────────────────────
     RESPONSIVE
  ───────────────────────────────────────────── */

  /* Mobile: sidebar vira drawer */
  @media (max-width: 767px) {
    .ox-sidebar {
      position: fixed;
      top: 0; left: 0; bottom: 0;
      transform: translateX(-100%);
    }
    .ox-sidebar.open {
      transform: translateX(0);
      box-shadow: 4px 0 32px rgba(0,0,0,.5);
    }
    .ox-hamburger { display: flex !important; }
    .ox-badge-db-label { display: none; }
    .ox-perfil-label   { display: none; }
    .ox-header-sub     { display: none; }
  }

  /* Tablet */
  @media (min-width: 768px) and (max-width: 1023px) {
    :root { --ox-sidebar-w: 200px; }
    .ox-hamburger { display: none !important; }
    .ox-content { padding: 18px; }
  }

  /* Desktop */
  @media (min-width: 1024px) {
    .ox-hamburger { display: none !important; }
    .ox-content { padding: 22px 24px; }
    .ox-header   { padding: 0 24px; gap: 12px; }
  }

  /* Cards: 1 col em telas < 480px */
  @media (max-width: 479px) {
    .ox-cards-grid { grid-template-columns: 1fr; }
    .ox-stat-value { font-size: 24px; }
  }

  /* Oculta coluna Setor em telas pequenas */
  @media (max-width: 640px) {
    .ox-col-setor { display: none; }
    .ox-col-delta { display: none; }
  }
`;

// ─── COMPONENTES ───────────────────────────────────────────────────────────────

function GlobalStyles() {
  return <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />;
}

function ScoreBar({ score }) {
  const color = scoreColor(score);
  return (
    <div className="ox-score-wrap">
      <div className="ox-score-track">
        <div className="ox-score-fill" style={{ width: `${score}%`, background: color }} />
      </div>
      <span className="ox-score-num" style={{ color }}>{score}</span>
    </div>
  );
}

function TierBadge({ tier }) {
  const cfg = TIER_CFG[tier];
  return (
    <span
      className="ox-tier-badge"
      style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}
    >
      <span className="ox-tier-dot" style={{ background: cfg.dot }} />
      {cfg.label}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, sub, accent, accent2 }) {
  const grad = accent2
    ? `linear-gradient(90deg, ${accent}, ${accent2}80)`
    : accent;
  return (
    <div className="ox-stat-card ox-fadein">
      <div className="ox-stat-stripe" style={{ background: grad }} />
      <p className="ox-stat-label">{label}</p>
      <p className="ox-stat-value" style={{ color: "var(--ox-text-primary)" }}>{value}</p>
      <p className="ox-stat-sub" style={{ color: accent }}>{sub}</p>
      <div
        className="ox-stat-icon"
        style={{ background: `${accent}18` }}
      >
        <Icon size={17} color={accent} />
      </div>
    </div>
  );
}

// ─── PÁGINAS ───────────────────────────────────────────────────────────────────

function DashboardPage({ perfil }) {
  const [pitched, setPitched] = useState(null);

  const tier1Count = LEADS.filter((l) => l.tier === 1).length;
  const avgScore   = Math.round(LEADS.reduce((a, l) => a + l.score, 0) / LEADS.length);

  return (
    <div className="ox-content">
      {/* Section label */}
      <div className="ox-section-label">
        <Activity size={13} color="var(--ox-blue)" />
        <span>Visão Geral · {LEADS.length} leads ativos</span>
        <div className="ox-divider" />
      </div>

      {/* Cards */}
      <div className="ox-cards-grid">
        <StatCard
          icon={AlertTriangle}
          label="Leads TIER 1 (Críticos)"
          value={tier1Count}
          sub="↑ 1 novo esta semana"
          accent="#EF4444"
        />
        <StatCard
          icon={TrendingUp}
          label="Média de Score"
          value={avgScore}
          sub="Acima da meta de 60 pts"
          accent="#3B82F6"
          accent2="#2563EB"
        />
        <StatCard
          icon={Target}
          label="Conversão Estimada"
          value="34%"
          sub="Baseado em perfil atual"
          accent="#10B981"
        />
      </div>

      {/* Tabela */}
      <div className="ox-table-panel ox-fadein">
        <div className="ox-table-topbar">
          <Zap size={14} color="var(--ox-blue-glow)" />
          <span className="ox-table-topbar-title">Pipeline · Matriz de Propensão</span>
          <span className="ox-table-topbar-meta">
            Perfil:{" "}
            <strong style={{ color: "var(--ox-blue-glow)" }}>{perfil}</strong>
          </span>
        </div>

        <div className="ox-table-scroll">
          <table className="ox-table">
            <thead>
              <tr>
                <th style={{ width: 36 }}>#</th>
                <th>Empresa</th>
                <th className="ox-col-setor">Setor</th>
                <th style={{ minWidth: 120 }}>Score</th>
                <th>Tier</th>
                <th className="ox-col-delta">Δ 7d</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {LEADS.map((lead, i) => {
                const delta = parseInt(lead.delta, 10);
                const dColor =
                  delta > 0 ? "#10B981" : delta < 0 ? "#EF4444" : "var(--ox-text-muted)";
                const isPitched = pitched === lead.id;

                return (
                  <tr key={lead.id}>
                    <td className="ox-row-num">{String(i + 1).padStart(2, "0")}</td>
                    <td>
                      <div className="ox-company">
                        <span className="ox-dot" style={{ background: scoreColor(lead.score) }} />
                        <span className="ox-company-name">{lead.empresa}</span>
                      </div>
                    </td>
                    <td className="ox-col-setor">
                      <span className="ox-setor-txt">{lead.setor}</span>
                    </td>
                    <td>
                      <ScoreBar score={lead.score} />
                    </td>
                    <td>
                      <TierBadge tier={lead.tier} />
                    </td>
                    <td className="ox-col-delta">
                      <span className="ox-delta" style={{ color: dColor }}>
                        {delta > 0 ? "+" : ""}{lead.delta}
                      </span>
                    </td>
                    <td>
                      <button
                        className={`ox-action-btn${isPitched ? " pitched" : ""}`}
                        onClick={() => setPitched(isPitched ? null : lead.id)}
                      >
                        <Eye size={11} />
                        Ver Pitch
                        <ArrowUpRight size={10} style={{ opacity: 0.6 }} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer / legenda */}
        <div className="ox-table-footer">
          {[1, 2, 3].map((t) => {
            const count = LEADS.filter((l) => l.tier === t).length;
            const cfg   = TIER_CFG[t];
            return (
              <div key={t} className="ox-legend">
                <span className="ox-legend-dot" style={{ background: cfg.dot }} />
                {cfg.label}:{" "}
                <strong style={{ color: "var(--ox-text-primary)", marginLeft: 3 }}>
                  {count}
                </strong>
              </div>
            );
          })}
          <span className="ox-footer-meta">Motor v1.0 · Score: {perfil}</span>
        </div>
      </div>
    </div>
  );
}

function PlaceholderPage({ title, icon: Icon, description }) {
  return (
    <div className="ox-placeholder ox-fadein">
      <Icon size={40} color="var(--ox-border-bright)" />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

const PAGES = {
  dashboard: {
    label: "Dashboard",
    component: ({ perfil }) => <DashboardPage perfil={perfil} />,
  },
  leads: {
    label: "Busca de Leads",
    component: () => (
      <PlaceholderPage
        title="Busca de Leads"
        icon={Search}
        description="Pesquise e filtre leads por setor, score e região."
      />
    ),
  },
  produtos: {
    label: "Config. Produtos",
    component: () => (
      <PlaceholderPage
        title="Configuração de Produtos"
        icon={Package2}
        description="Alterne entre Protheus, Cloud e outros módulos TOTVS."
      />
    ),
  },
  settings: {
    label: "Configurações",
    component: () => (
      <PlaceholderPage
        title="Configurações"
        icon={Settings}
        description="Preferências do sistema, integrações e usuários."
      />
    ),
  },
};

// ─── SHELL PRINCIPAL ────────────────────────────────────────────────────────────

export default function OmnixDashboard() {
  const [activePage,  setActivePage]  = useState("dashboard");
  const [perfil,      setPerfil]      = useState("Vendedor de ERP");
  const [perfilOpen,  setPerfilOpen]  = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fecha dropdown ao clicar fora
  const closeDropdown = useCallback(() => setPerfilOpen(false), []);
  useEffect(() => {
    if (!perfilOpen) return;
    const handler = (e) => {
      if (!e.target.closest(".ox-perfil-wrap")) closeDropdown();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [perfilOpen, closeDropdown]);

  // Fecha sidebar ao navegar (mobile)
  function navigate(id) {
    setActivePage(id);
    setSidebarOpen(false);
  }

  const ActivePage = PAGES[activePage]?.component;
  const pageLabel  = PAGES[activePage]?.label ?? "Dashboard";

  return (
    <>
      <GlobalStyles />
      <div className="ox-root">

        {/* ── Overlay mobile ── */}
        <div
          className={`ox-overlay${sidebarOpen ? " open" : ""}`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* ── Sidebar ── */}
        <aside className={`ox-sidebar${sidebarOpen ? " open" : ""}`}>
          {/* Logo */}
          <div className="ox-sidebar-logo">
            <div className="ox-logo-icon">
              <Cpu size={16} color="#fff" />
            </div>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, letterSpacing: ".04em", color: "#fff" }}>
                OMNIX
              </p>
              <p style={{ fontSize: 9, color: "var(--ox-text-muted)", letterSpacing: ".1em", textTransform: "uppercase" }}>
                Lead Intelligence
              </p>
            </div>
          </div>

          {/* Nav */}
          <nav className="ox-nav">
            <p className="ox-nav-section">Menu</p>
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`ox-nav-btn${activePage === id ? " active" : ""}`}
                onClick={() => navigate(id)}
              >
                <Icon size={15} />
                {label}
                {activePage === id && (
                  <ChevronRight size={12} className="ox-nav-arrow" />
                )}
              </button>
            ))}
          </nav>

          {/* User footer */}
          <div className="ox-sidebar-footer">
            <div className="ox-user-row">
              <div className="ox-avatar">BC</div>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: 12, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  Bícego
                </p>
                <p style={{ fontSize: 10, color: "var(--ox-text-muted)" }}>
                  TBC · GDM Coord.
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main ── */}
        <div className="ox-main">

          {/* Header */}
          <header className="ox-header">
            {/* Hamburger (mobile only) */}
            <button
              className="ox-icon-btn ox-hamburger"
              style={{ display: "none" }}
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menu"
            >
              <Menu size={16} color="var(--ox-text-muted)" />
            </button>

            <div className="ox-header-spacer">
              <p className="ox-header-title">{pageLabel}</p>
              <p className="ox-header-sub">TBC · Canais TOTVS · Atualizado agora</p>
            </div>

            {/* DB status */}
            <div className="ox-badge-db">
              <Database size={11} color="var(--ox-green)" />
              <span className="ox-badge-db-label">PostgreSQL · Conectado</span>
              <div className="ox-pulse" />
            </div>

            {/* Perfil selector */}
            <div className="ox-perfil-wrap">
              <button
                className="ox-perfil-btn"
                onClick={() => setPerfilOpen((v) => !v)}
              >
                <Shield size={13} color="var(--ox-blue-glow)" />
                <span className="ox-perfil-label">{perfil}</span>
                <ChevronDown size={12} color="var(--ox-text-muted)" />
              </button>
              {perfilOpen && (
                <div className="ox-dropdown">
                  {PERFIS.map((p) => (
                    <button
                      key={p}
                      className={`ox-dropdown-item${p === perfil ? " active" : ""}`}
                      onClick={() => { setPerfil(p); setPerfilOpen(false); }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Bell */}
            <button className="ox-icon-btn" aria-label="Notificações">
              <Bell size={14} color="var(--ox-text-muted)" />
            </button>
          </header>

          {/* Página ativa */}
          {ActivePage && <ActivePage perfil={perfil} />}
        </div>
      </div>
    </>
  );
}

