import { ReactNode, useState } from "react";
import { CaretLeft, List, Bell, MagnifyingGlass, X, Check, CaretRight, CaretDown, Tray, WarningCircle, CalendarBlank, SquaresFour, Lightning, Handshake, CheckCircle, DotsThree, Plus } from "@phosphor-icons/react";
import { useApp } from "../navigation/store";
import { initials } from "../mock-data/data";

const PAL = ["#7C3AED", "#047857", "#B45309", "#DB2777", "#0369A1", "#1D4ED8"];
export const colorFor = (s: string) => PAL[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % PAL.length];
export const Avatar = ({ name, size }: { name: string; size?: "sm" | "lg" }) => <span className={`avatar ${size ?? ""}`} style={{ background: colorFor(name) }}>{initials(name)}</span>;

const LEAD_TONE: Record<string, string> = { New: "info", Contacted: "", Qualified: "success", "In Progress": "warn", Lost: "danger", Unqualified: "neutral" };
const STAGE_TONE = (s: string) => (s === "Closed Won" ? "success" : s === "Negotiation/Review" ? "warn" : s === "Qualification" ? "neutral" : "");
const PRI_TONE: Record<string, string> = { High: "danger", Medium: "warn", Low: "neutral" };
export const Badge = ({ tone = "", children }: { tone?: string; children: ReactNode }) => <span className={`badge ${tone}`}>{children}</span>;
export const LeadBadge = ({ s }: { s: string }) => <Badge tone={LEAD_TONE[s]}>{s}</Badge>;
export const StageBadge = ({ s }: { s: string }) => <Badge tone={STAGE_TONE(s)}>{s === "Proposal/Price Quote" ? "Proposal" : s === "Negotiation/Review" ? "Negotiation" : s}</Badge>;
export const PriBadge = ({ s }: { s: string }) => (s ? <Badge tone={PRI_TONE[s]}>{s}</Badge> : null);
export const TaskStatusBadge = ({ s }: { s: string }) => <Badge tone={s === "Completed" ? "success" : s === "In Progress" ? "info" : s === "Backlog" ? "neutral" : ""}>{s}</Badge>;

/* ── App bar: menu / back, title, actions ── */
export function AppBar({ title, sub, menu, actions, onBack }: { title: string; sub?: string; menu?: boolean; actions?: ReactNode; onBack?: () => void }) {
  const { back, open, stack, go, unread } = useApp();
  return (
    <div className="appbar">
      {menu ? <button className="ib" aria-label="Open menu" onClick={() => open(<DrawerMenu />)}><List size={24} /></button>
        : stack.length > 1 || onBack ? <button className="ib" aria-label="Back" onClick={onBack ?? back}><CaretLeft size={24} weight="bold" /></button> : null}
      <h1><span className="ell" style={{ display: "block" }}>{title}</span>{sub && <span className="sub ell">{sub}</span>}</h1>
      {actions}
      {menu && <button className="ib" aria-label="Notifications" onClick={() => go("GL-03")}><Bell size={22} /><span className="dot">{unread || ""}</span></button>}
    </div>
  );
}
export const IconBtn = ({ icon, label, onClick }: { icon: ReactNode; label: string; onClick?: () => void }) => <button className="ib" aria-label={label} onClick={onClick}>{icon}</button>;

/* ── Bottom navigation ── */
export function BottomNav({ active }: { active: string }) {
  const { root, open } = useApp();
  const items = [
    { id: "home", ic: <SquaresFour size={22} />, l: "Home", to: "DB-01" }, { id: "leads", ic: <Lightning size={22} />, l: "Leads", to: "LD-01", bd: 14 },
    { id: "deals", ic: <Handshake size={22} />, l: "Deals", to: "DL-01" }, { id: "tasks", ic: <CheckCircle size={22} />, l: "Tasks", to: "TK-01", bd: 7 },
  ];
  return (
    <nav className="bottomnav" aria-label="Primary">
      {items.map(i => <button key={i.id} className={active === i.id ? "on" : ""} onClick={() => root(i.to)}><span className="pill">{i.ic}</span>{i.l}{i.bd && active !== i.id && <span className="bd">{i.bd}</span>}</button>)}
      <button className={active === "more" ? "on" : ""} onClick={() => open(<DrawerMenu />)}><span className="pill"><DotsThree size={22} weight="bold" /></span>More</button>
    </nav>
  );
}

/* ── Navigation drawer: every web sidebar module + Settings + profile ── */
export function DrawerMenu() {
  const { root, close, cur, say } = useApp();
  const items: [string, string, string, number?][] = [
    ["Dashboard", "DB-01", "SquaresFour"], ["Leads", "LD-01", "Lightning", 14], ["Deals", "DL-01", "Handshake"], ["Contacts", "CT-01", "AddressBook"],
    ["Accounts", "AC-01", "Buildings"], ["Tasks", "TK-01", "CheckCircle", 7], ["Customer Comms", "CM-01", "ChatTeardropText"], ["Reports", "RP-01", "ChartBar"],
  ];
  return (<>
    <div className="scrim" onClick={close} />
    <aside className="drawer" aria-label="Main menu">
      <div className="row" style={{ padding: "16px 16px 12px", borderBottom: "1px solid var(--border)" }}>
        <button className="ib" aria-label="Close menu" onClick={close}><X size={22} /></button><Logo h={28} />
      </div>
      <nav style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
        {items.map(([l, to, ic, bd]) => <a key={to} role="button" className={cur.id === to ? "on" : ""} onClick={() => root(to)}><Ico n={ic} />{l}{bd ? <span className="bd">{bd}</span> : null}</a>)}
      </nav>
      <div style={{ borderTop: "1px solid var(--border)", padding: "8px 0 24px" }}>
        <a role="button" onClick={() => root("ST-01")}><Ico n="GearSix" />Settings</a>
        <a role="button" onClick={() => root("GL-04")} style={{ minHeight: 64 }}><Avatar name="PM SDL" /><span><b style={{ display: "block", color: "var(--heading)", fontSize: 14 }}>PM SDL</b><small style={{ color: "var(--text-3)", fontSize: 12 }}>Admin · dmops@socialdnalabs.com</small></span></a>
        <a role="button" onClick={() => { close(); root("AU-02"); say("Signed out"); }}><Ico n="SignOut" />Sign out</a>
      </div>
    </aside>
  </>);
}
import * as Ph from "@phosphor-icons/react";
export const Ico = ({ n, size = 22, ...r }: { n: string; size?: number; [k: string]: any }) => { const C = (Ph as any)[n] ?? Ph.Circle; return <C size={size} {...r} />; };
export const Logo = ({ h = 28, dark }: { h?: number; dark?: boolean }) => { const { mode } = useApp(); return <img src={new URL(`../assets/${(dark ?? mode === "dark") ? "logo-dark" : "logo"}.png`, import.meta.url).href} alt="EVOQ CRM" style={{ height: h }} />; };

/* ── Overlays ── */
export function Sheet({ title, children, footer, tall }: { title: string; children: ReactNode; footer?: ReactNode; tall?: boolean }) {
  const { close } = useApp();
  return (<>
    <div className="scrim" onClick={close} />
    <div className="sheet" role="dialog" aria-label={title} style={tall ? { height: "88%" } : undefined}>
      <div className="grab" /><div className="sh">{title}<button className="ib" aria-label="Close" onClick={close} style={{ width: 36, height: 36 }}><X size={20} /></button></div>
      <div className="sb" style={tall ? { flex: 1 } : undefined}>{children}</div>
      {footer && <div className="sf">{footer}</div>}
    </div>
  </>);
}
export function Dialog({ title, body, confirm, danger, onConfirm }: { title: string; body: string; confirm: string; danger?: boolean; onConfirm: () => void }) {
  const { close } = useApp();
  return (<><div className="scrim" onClick={close} /><div className="dialog" role="alertdialog" aria-label={title}>
    <h3>{title}</h3><p>{body}</p>
    <div className="acts"><button className="btn ghost" onClick={close}>Cancel</button><button className={`btn ${danger ? "danger" : "primary"}`} onClick={() => { onConfirm(); }}>{confirm}</button></div>
  </div></>);
}
export function ActionMenu({ title, items }: { title: string; items: { icon: string; label: string; danger?: boolean; run: () => void }[] }) {
  const { close } = useApp();
  return <Sheet title={title}>{items.map(i => <button key={i.label} className={`menuitem ${i.danger ? "danger" : ""}`} onClick={() => { close(); i.run(); }}><Ico n={i.icon} size={22} />{i.label}</button>)}</Sheet>;
}
export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return <div className={`toast ${toast.kind}`} role="status">{toast.kind === "ok" ? <CheckCircle size={22} weight="fill" /> : <WarningCircle size={22} weight="fill" />}{toast.msg}</div>;
}

/* ── Inputs ── */
export function Field({ label, req, error, helper, children }: { label: string; req?: boolean; error?: string; helper?: string; children: ReactNode }) {
  return <div className="field"><label>{label}{req && <i> *</i>}</label>{children}{error ? <span className="errtxt">{error}</span> : helper ? <span className="helper">{helper}</span> : null}</div>;
}
export function Text({ label, v, set, req, error, type = "text", ph, area, helper, prefix }: { label: string; v: string; set: (s: string) => void; req?: boolean; error?: string; type?: string; ph?: string; area?: boolean; helper?: string; prefix?: string }) {
  return <Field label={label} req={req} error={error} helper={helper}>
    {area ? <textarea className={`input ${error ? "err" : ""}`} value={v} placeholder={ph} onChange={e => set(e.target.value)} />
      : <div style={{ position: "relative" }}>{prefix && <span style={{ position: "absolute", left: 14, top: 13, color: "var(--text-3)" }}>{prefix}</span>}
        <input className={`input ${error ? "err" : ""}`} style={prefix ? { paddingLeft: 30 } : undefined} type={type} value={v} placeholder={ph} inputMode={type === "tel" ? "tel" : type === "email" ? "email" : undefined} onChange={e => set(e.target.value)} /></div>}
  </Field>;
}
/** Dropdown → bottom-sheet picker (mobile pattern for the web's MUI Select). */
export function Select({ label, v, set, options, req, error, ph = "Select" }: { label: string; v: string; set: (s: string) => void; options: string[]; req?: boolean; error?: string; ph?: string }) {
  const { open, close } = useApp();
  return <Field label={label} req={req} error={error}>
    <button type="button" className={`input ${error ? "err" : ""}`} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left", color: v ? "var(--text)" : "var(--text-faint)" }}
      onClick={() => open(<Sheet title={label}>{options.map(o => <button key={o} className="menuitem" onClick={() => { set(o); close(); }}>{o}{o === v && <Check size={20} style={{ marginLeft: "auto", color: "var(--brand)" }} weight="bold" />}</button>)}</Sheet>)}>
      <span className="ell">{v || ph}</span><CaretDown size={16} color="var(--text-3)" />
    </button></Field>;
}
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function DateField({ label, v, set, req, error }: { label: string; v: string; set: (s: string) => void; req?: boolean; error?: string }) {
  const { open, close } = useApp();
  return <Field label={label} req={req} error={error}>
    <button type="button" className={`input ${error ? "err" : ""}`} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left", color: v ? "var(--text)" : "var(--text-faint)" }}
      onClick={() => open(<DatePicker value={v} onPick={d => { set(d); close(); }} />)}><span>{v || "Select date"}</span><CalendarBlank size={18} color="var(--text-3)" /></button></Field>;
}
export function DatePicker({ value, onPick }: { value: string; onPick: (s: string) => void }) {
  const [m, setM] = useState(5), y = 2026; const first = new Date(y, m, 1).getDay(); const days = new Date(y, m + 1, 0).getDate();
  const [sel, setSel] = useState<number | null>(null);
  const cells = [...Array(first).fill(0), ...Array.from({ length: days }, (_, i) => i + 1)];
  const fmt = (d: number) => `${String(d).padStart(2, "0")} ${MONTHS[m]} ${y}`;
  return <Sheet title="Select date" footer={<><button className="btn outline" onClick={() => onPick("")}>Clear</button><button className="btn primary" disabled={!sel} onClick={() => sel && onPick(fmt(sel))}>Done</button></>}>
    <div className="row"><button className="ib" aria-label="Previous month" onClick={() => setM(x => (x + 11) % 12)}><CaretLeft size={20} /></button><b className="grow" style={{ textAlign: "center", color: "var(--heading)" }}>{MONTHS[m]} {y}</b><button className="ib" aria-label="Next month" onClick={() => setM(x => (x + 1) % 12)}><CaretRight size={20} /></button></div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, textAlign: "center" }}>
      {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <small key={i} style={{ color: "var(--text-3)", fontWeight: 600 }}>{d}</small>)}
      {cells.map((d, i) => d === 0 ? <span key={i} /> : <button key={i} onClick={() => setSel(d)} style={{ height: 40, borderRadius: 20, fontWeight: 600, background: sel === d || value === fmt(d) ? "var(--brand)" : "transparent", color: sel === d || value === fmt(d) ? "#fff" : "var(--text)" }}>{d}</button>)}
    </div>
  </Sheet>;
}
export const Switch = ({ on, set, label }: { on: boolean; set: (b: boolean) => void; label?: string }) => <button role="switch" aria-checked={on} aria-label={label} className={`sw ${on ? "on" : ""}`} onClick={() => set(!on)} />;
export const Check_ = ({ on }: { on: boolean }) => <span className={`check ${on ? "on" : ""}`}>{on && <Check size={14} weight="bold" />}</span>;

export function SearchBar({ v, set, ph, autoFocus }: { v: string; set: (s: string) => void; ph: string; autoFocus?: boolean }) {
  return <div className="searchbar"><MagnifyingGlass size={20} /><input value={v} onChange={e => set(e.target.value)} placeholder={ph} aria-label={ph} autoFocus={autoFocus} />{v && <button className="ib" aria-label="Clear search" style={{ width: 32, height: 32 }} onClick={() => set("")}><X size={18} /></button>}</div>;
}
export function Chips<T extends string>({ items, v, set, counts }: { items: T[]; v: T; set: (t: T) => void; counts?: Record<string, number> }) {
  return <div className="chips" role="tablist">{items.map(i => <button key={i} role="tab" aria-selected={v === i} className={`chip ${v === i ? "on" : ""}`} onClick={() => set(i)}>{i}{counts && <span className="n">{counts[i] ?? 0}</span>}</button>)}</div>;
}
export const Section = ({ children }: { children: ReactNode }) => <div className="sect">{children}</div>;
export const Kv = ({ items }: { items: [string, string | undefined, boolean?][] }) => <div className="kv">{items.map(([k, v, full]) => <div key={k} className={full ? "full" : ""}><div className="k">{k}</div><div className={`v ${v ? "" : "none"}`}>{v || "—"}</div></div>)}</div>;
export const Card = ({ children, onClick, pad = true, style }: { children: ReactNode; onClick?: () => void; pad?: boolean; style?: any }) => onClick ? <button className={`card ${pad ? "pad" : ""} press`} style={{ textAlign: "left", width: "100%", ...style }} onClick={onClick}>{children}</button> : <div className={`card ${pad ? "pad" : ""}`} style={style}>{children}</div>;
export const SectionCard = ({ icon, title, action, children }: { icon: string; title: string; action?: ReactNode; children: ReactNode }) => <div className="card pad" style={{ display: "flex", flexDirection: "column", gap: 14 }}><div className="row"><span style={{ width: 28, height: 28, borderRadius: 8, background: "var(--brand-soft)", color: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center" }}><Ico n={icon} size={16} weight="duotone" /></span><b className="grow" style={{ color: "var(--heading)", fontSize: 15 }}>{title}</b>{action}</div>{children}</div>;
export function Empty({ icon = "Tray", title, body, cta, onCta }: { icon?: string; title: string; body: string; cta?: string; onCta?: () => void }) {
  return <div className="empty"><div className="ic"><Ico n={icon} size={34} weight="duotone" /></div><h3>{title}</h3><p>{body}</p>{cta && <button className="btn primary" style={{ marginTop: 8 }} onClick={onCta}>{cta}</button>}</div>;
}
export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return <div className="empty"><div className="ic" style={{ background: "var(--danger-bg)", color: "var(--danger)" }}><WarningCircle size={34} weight="duotone" /></div><h3>Couldn't load data</h3><p>Check your connection and try again.</p><button className="btn outline" onClick={onRetry}>Try again</button></div>;
}
export function ListSkeleton({ n = 5 }: { n?: number }) { return <>{Array.from({ length: n }).map((_, i) => <div key={i} className="card pad row"><div className="skel" style={{ width: 40, height: 40, borderRadius: 20 }} /><div className="grow" style={{ display: "flex", flexDirection: "column", gap: 8 }}><div className="skel" style={{ height: 14, width: "60%" }} /><div className="skel" style={{ height: 12, width: "40%" }} /></div></div>)}</>; }
export const Fab = ({ label, onClick }: { label?: string; onClick: () => void }) => <button className="fab" aria-label={label ?? "Add"} onClick={onClick}><Plus size={24} weight="bold" />{label}</button>;
export const Page = ({ children, nav, fab }: { children: ReactNode; nav?: string; fab?: ReactNode }) => <div className="page">{children}{fab}{nav && <BottomNav active={nav} />}</div>;
/** Switches a screen between its real content and the loading / error / empty demo states (set from the workspace panel). */
export function StateGate({ children, empty }: { children: ReactNode; empty?: ReactNode }) {
  const { forceState, setForceState } = useApp();
  if (forceState === "loading") return <ListSkeleton />;
  if (forceState === "error") return <ErrorState onRetry={() => setForceState("")} />;
  if (forceState === "empty" && empty) return <>{empty}</>;
  return <>{children}</>;
}
