import { useEffect, useState } from "react";
import { Eye, EyeSlash, Users, Lightning, Handshake, Wallet, ClipboardText, CalendarBlank, TrendUp, CaretDown, Check, GearSix, ArrowRight, TrendDown, CheckCircle, UserPlus, PencilSimple, CurrencyDollar, EnvelopeSimple } from "@phosphor-icons/react";
import { useApp } from "../navigation/store";
import { AppBar, Page, Logo, Text, Field, Sheet, Avatar, Card, Section, Empty, StateGate, Switch, Ico, Badge, SearchBar, LeadBadge, StageBadge, IconBtn } from "../components/ui";
import { KPIS, REVENUE, STAGE_COUNTS, ACTIVITY, NOTIFICATIONS, fmtINR, THEMES } from "../mock-data/data";

/* ───────────── Auth ───────────── */
export function Splash() {
  const { root } = useApp();
  useEffect(() => { const t = setTimeout(() => root("AU-02"), 1800); return () => clearTimeout(t); }, []);
  return <div className="page splash" style={{ display: "flex" }} onClick={() => root("AU-02")}>
    <div style={{ background: "#fff", borderRadius: 24, padding: "18px 26px" }}><Logo h={48} dark={false} /></div>
    <p style={{ opacity: .85, fontWeight: 500 }}>Sales, leads and deals — in your pocket</p>
    <div className="skel" style={{ width: 120, height: 4, marginTop: 24, opacity: .4 }} />
  </div>;
}
export function Login() {
  const { root, go, say } = useApp();
  const [e, setE] = useState("pm@socialdnalabs.com"), [p, setP] = useState("password"), [show, setShow] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const submit = () => {
    if (!e.includes("@")) return setErr("Enter a valid work email.");
    if (p.length < 6) return setErr("Password must be at least 6 characters.");
    setErr(""); setBusy(true); setTimeout(() => { setBusy(false); say("Welcome back, PM SDL"); root("DB-01"); }, 900);
  };
  return <Page><div className="scroll" style={{ justifyContent: "center", gap: 20, padding: 24 }}>
    <Logo h={40} />
    <div><h2 style={{ fontSize: 24, color: "var(--heading)", fontWeight: 800 }}>Welcome back</h2><p className="t-body">Sign in to your EVOQ CRM workspace</p></div>
    <Text label="Email" v={e} set={setE} type="email" req />
    <Field label="Password" req error={err}>
      <div style={{ position: "relative" }}><input className={`input ${err ? "err" : ""}`} type={show ? "text" : "password"} value={p} onChange={x => setP(x.target.value)} style={{ paddingRight: 48 }} />
        <button className="ib" aria-label={show ? "Hide password" : "Show password"} style={{ position: "absolute", right: 2, top: 2 }} onClick={() => setShow(!show)}>{show ? <EyeSlash size={20} /> : <Eye size={20} />}</button></div>
    </Field>
    <button className="btn ghost" style={{ alignSelf: "flex-end", marginTop: -8 }} onClick={() => go("AU-04")}>Forgot password?</button>
    <button className="btn primary block" disabled={busy} onClick={submit}>{busy ? "Signing in…" : "Sign in"}</button>
    <p className="t-body" style={{ textAlign: "center" }}>New to EVOQ? <button className="btn ghost sm" onClick={() => go("AU-03")}>Create account</button></p>
  </div></Page>;
}
export function Register() {
  const { back, say, root } = useApp();
  const [n, setN] = useState(""), [e, setE] = useState(""), [p, setP] = useState(""), [c, setC] = useState(""), [tried, setTried] = useState(false);
  const bad = { n: !n, e: !e.includes("@"), p: p.length < 6, c: c !== p };
  return <Page><AppBar title="Create account" /><div className="scroll">
    <p className="t-body">Get started your journey with EVOQ CRM.</p>
    <Text label="Full name" v={n} set={setN} req error={tried && bad.n ? "Name is required" : ""} />
    <Text label="Work email" v={e} set={setE} type="email" req error={tried && bad.e ? "Enter a valid email" : ""} />
    <Text label="Password" v={p} set={setP} type="password" req error={tried && bad.p ? "At least 6 characters" : ""} />
    <Text label="Confirm password" v={c} set={setC} type="password" req error={tried && bad.c ? "Passwords do not match" : ""} />
    <button className="btn primary block" onClick={() => { setTried(true); if (!Object.values(bad).some(Boolean)) { say("Account created"); root("AU-02"); } }}>Create account</button>
  </div></Page>;
}
export function Forgot() {
  const { back, go } = useApp(); const [e, setE] = useState(""); const [sent, setSent] = useState(false);
  if (sent) return <Page><AppBar title="Check your email" /><div className="scroll"><Empty icon="EnvelopeSimple" title="Check your email" body={`We sent a reset link to ${e}.`} cta="Back to sign in" onCta={() => go("AU-02")} /></div></Page>;
  return <Page><AppBar title="Forgot password?" /><div className="scroll">
    <p className="t-body">Enter your email and we'll send you a link to reset your password.</p>
    <Text label="Email" v={e} set={setE} type="email" req error={e && !e.includes("@") ? "Enter a valid email" : ""} />
    <button className="btn primary block" disabled={!e.includes("@")} onClick={() => setSent(true)}>Send reset link</button>
  </div></Page>;
}

/* ───────────── Dashboard ───────────── */
const Spark = ({ d, c }: { d: number[]; c: string }) => { const mx = Math.max(...d), mn = Math.min(...d), W = 76, H = 28; const pts = d.map((v, i) => `${(i / (d.length - 1)) * W},${H - ((v - mn) / (mx - mn || 1)) * H}`).join(" "); return <svg width={W} height={H} aria-hidden><polyline points={pts} fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>; };
const KPI_ICON = [Users, Lightning, Handshake, Wallet];
export function Dashboard() {
  const { go, root, open, close, deals, tasks, leads } = useApp();
  const [dash, setDash] = useState("Dashboard V1");
  const picker = () => open(<Sheet title="Switch dashboard">
    <button className="menuitem" onClick={() => { setDash("Dashboard V1"); close(); }}>Dashboard V1<Check size={20} style={{ marginLeft: "auto", color: "var(--brand)" }} weight="bold" /></button>
    <div className="divider" />
    <button className="menuitem" onClick={() => { go("ST-homepage"); }}><GearSix size={22} />Manage dashboards</button></Sheet>);
  const maxR = Math.max(...REVENUE.map(r => r.v));
  const due = tasks.filter(t => t.status !== "Completed" && t.due === "30 May 2026").length;
  return <Page nav="home"><AppBar menu title="Dashboard" sub={dash} actions={<IconBtn icon={<MagnifyingGlassI />} label="Search" onClick={() => go("GL-02")} />} />
    <div className="scroll"><StateGate>
      <button className="chip" style={{ alignSelf: "flex-start" }} onClick={picker}>{dash}<CaretDown size={13} weight="bold" /></button>
      <div className="banner">
        <p style={{ fontSize: 12, color: "#C5D8F7", fontWeight: 600 }}>👋 Good morning</p>
        <h2 style={{ fontSize: 20, fontWeight: 800 }}>Welcome back, PM SDL</h2>
        <p style={{ fontSize: 12, color: "#C5D8F7", marginBottom: 12 }}>Your CRM snapshot for <b style={{ color: "#fff" }}>Saturday, 30 May 2026</b></p>
        <div className="row gap8">
          <button className="stat" onClick={() => root("TK-01")}><b>{due || 7}</b>Tasks due today</button>
          <button className="stat" onClick={() => root("DL-01")}><b>3</b>Deals to follow up</button>
          <button className="stat" onClick={() => root("TK-01")}><b>2</b>Meetings today</button>
          <button className="stat" onClick={() => root("LD-01")}><b>+84</b>New leads this week</button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {KPIS.map((k, i) => { const I = KPI_ICON[i]; return <button key={k.key} className="kpi" style={{ background: k.fill, textAlign: "left" }} onClick={() => root(i === 3 ? "RP-01" : i === 2 ? "DL-01" : i === 1 ? "LD-01" : "CT-01")}>
          <div className="row" style={{ justifyContent: "space-between" }}><span style={{ color: k.deep }}><I size={20} weight="duotone" /></span><span style={{ fontSize: 11, fontWeight: 700, color: k.deep, display: "flex", gap: 2, alignItems: "center" }}><TrendUp size={12} />{k.trend}%</span></div>
          <div className="val" style={{ marginTop: 8 }}>{k.value}</div><div className="lbl">{k.title}</div><div style={{ marginTop: 6 }}><Spark d={k.spark} c={k.deep} /></div></button>; })}
      </div>
      <Section>Revenue trend</Section>
      <Card><div className="bars">{REVENUE.map(r => <div key={r.m}><small>₹{Math.round(r.v / 1000)}k</small><span style={{ height: `${(r.v / maxR) * 80}%`, opacity: r.m === "May '26" ? 1 : .55 }} /><small>{r.m.split(" ")[0]}</small></div>)}</div></Card>
      <Section>Deals by stage</Section>
      <Card><div style={{ display: "flex", flexDirection: "column", gap: 10 }}>{STAGE_COUNTS.map(s => <div key={s.name} className="hbar"><span className="ell">{s.name}</span><i style={{ width: `${(s.n / 425) * 100}%`, background: s.color }} /><b>{s.n}</b></div>)}</div></Card>
      <div className="row"><Section>Recent deals</Section><button className="btn ghost sm" onClick={() => root("DL-01")}>View all<ArrowRight size={14} /></button></div>
      {deals.slice(0, 4).map(d => <Card key={d.id} onClick={() => go("DL-02", d.id)}><div className="row"><div className="grow"><div className="t-title ell">{d.account}</div><div className="t-sub">{d.owner} · Close {d.closing}</div></div><div style={{ textAlign: "right" }}><b style={{ color: "var(--heading)" }}>{fmtINR(d.amount)}</b><div><StageBadge s={d.stage} /></div></div></div></Card>)}
      <Section>Recent activity</Section>
      <Card><div className="tl">{ACTIVITY.map(a => <div key={a.id}><div className="t-title" style={{ fontSize: 14 }}>{a.title}</div><div className="t-sub">{a.user} · {a.time}</div></div>)}</div></Card>
    </StateGate></div></Page>;
}
const MagnifyingGlassI = () => <Ico n="MagnifyingGlass" size={22} />;
export function DashboardSwitcher() { return <Dashboard />; }

/* ───────────── Global search (web header searches leads + deals) ───────────── */
export function GlobalSearch() {
  const { leads, deals, go } = useApp(); const [q, setQ] = useState("");
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const hit = (arr: string[]) => terms.every(t => arr.join(" ").toLowerCase().includes(t));
  const L = terms.length ? leads.filter(l => hit([l.name, l.company, l.email, l.mobile, l.status, l.owner, l.leadSource])).slice(0, 5) : [];
  const Dl = terms.length ? deals.filter(d => hit([d.name, d.account, d.contact, d.stage, d.owner])).slice(0, 5) : [];
  return <Page><AppBar title="Search" /><div className="scroll">
    <SearchBar v={q} set={setQ} ph="Search leads, deals…" autoFocus />
    {!terms.length && <Empty icon="MagnifyingGlass" title="Search leads and deals" body="Type a name, company, stage or owner. Every word must match." />}
    {terms.length > 0 && !L.length && !Dl.length && <Empty icon="MagnifyingGlass" title="No results" body={`Nothing matches “${q}”.`} />}
    {L.length > 0 && <><Section>Leads</Section>{L.map(l => <Card key={l.id} onClick={() => go("LD-06", l.id)}><div className="row"><Avatar name={l.name} /><div className="grow"><div className="t-title ell">{l.name}</div><div className="t-sub ell">{[l.company, l.email].filter(Boolean).join(" · ") || "No company"}</div></div><LeadBadge s={l.status} /></div></Card>)}</>}
    {Dl.length > 0 && <><Section>Deals</Section>{Dl.map(d => <Card key={d.id} onClick={() => go("DL-02", d.id)}><div className="row"><div className="grow"><div className="t-title ell">{d.name}</div><div className="t-sub ell">{[d.account, d.contact].filter(Boolean).join(" · ")}</div></div><StageBadge s={d.stage} /></div></Card>)}</>}
  </div></Page>;
}

/* ───────────── Notifications ───────────── */
export function Notifications() {
  const { unread, markAllRead, say, go } = useApp(); const [all, setAll] = useState(false);
  const list = NOTIFICATIONS.map((n, i) => ({ ...n, unread: n.unread && unread > 0 }));
  return <Page><AppBar title="Notifications" actions={<button className="btn ghost sm" onClick={() => { markAllRead(); say("All marked as read"); }}>Mark all read</button>} />
    <div className="scroll"><StateGate empty={<Empty icon="BellSlash" title="You're all caught up" body="New activity on your leads, deals and tasks will appear here." />}>
      {list.map(n => <Card key={n.id} onClick={() => go(n.title.includes("lead") ? "LD-01" : n.title.includes("Task") ? "TK-01" : "DL-01")}><div className="row">{n.unread && <span style={{ width: 8, height: 8, borderRadius: 4, background: "var(--brand)" }} />}<div className="grow"><div className="t-title" style={{ fontSize: 14 }}>{n.title}</div><div className="t-sub">{n.sub} · {n.time}</div></div></div></Card>)}
      <p className="helper" style={{ textAlign: "center" }}>The web app shows a bell with an unread count; this list is a mobile expansion of it.</p>
    </StateGate></div></Page>;
}

/* ───────────── Profile / preferences ───────────── */
export function Profile() {
  const { root, mode, setMode, say } = useApp();
  return <Page nav="more"><AppBar menu title="Profile" /><div className="scroll">
    <Card><div className="row" style={{ flexDirection: "column", gap: 8, textAlign: "center" }}><Avatar name="PM SDL" size="lg" /><div className="t-title" style={{ fontSize: 18 }}>PM SDL</div><div className="t-sub">Admin · dmops@socialdnalabs.com</div></div></Card>
    <Card pad={false}>
      <button className="menuitem" style={{ padding: "0 16px" }} onClick={() => root("ST-personal")}><Ico n="User" />Personal settings</button><div className="divider" />
      <button className="menuitem" style={{ padding: "0 16px" }} onClick={() => root("ST-themes")}><Ico n="Palette" />Themes</button><div className="divider" />
      <div className="menuitem" style={{ padding: "0 16px" }}><Ico n="Moon" />Dark mode<span style={{ marginLeft: "auto" }}><Switch on={mode === "dark"} set={b => setMode(b ? "dark" : "light")} label="Dark mode" /></span></div>
    </Card>
    <button className="btn outline block" onClick={() => { say("Signed out"); root("AU-02"); }}><Ico n="SignOut" size={20} />Sign out</button>
  </div></Page>;
}
