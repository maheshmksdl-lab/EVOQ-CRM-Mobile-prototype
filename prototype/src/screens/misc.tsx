import { useState } from "react";
import { PushPin, DotsThreeVertical } from "@phosphor-icons/react";
import { useApp } from "../navigation/store";
import { AppBar, Page, Card, SearchBar, Badge, Empty, StateGate, Sheet, Dialog, ActionMenu, Fab, IconBtn, Text, Select, Section, Kv, SectionCard, Ico, Switch, Avatar, Check_, Chips } from "../components/ui";
import { SETTINGS_GROUPS, THEMES, REPORTS, OWNERS, fmtINR } from "../mock-data/data";

/* ───────────── Reports (list, view, create/edit — graph canvas replaced by a guided form) ───────────── */
export function ReportsList() {
  const { reports, setReports, go, open, say } = useApp(); const [q, setQ] = useState("");
  const shown = reports.filter(r => r.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  return <Page nav="more" fab={<Fab label="New report" onClick={() => go("RP-03")} />}><AppBar menu title="Reports" sub={`${shown.length} reports`} />
    <div className="scroll" style={{ paddingBottom: 96 }}><SearchBar v={q} set={setQ} ph="Search all reports" />
      <StateGate empty={<Empty icon="ChartBar" title="No reports yet" body="Build a report from Deals or Accounts." cta="New report" onCta={() => go("RP-03")} />}>
        {shown.length === 0 && <Empty icon="MagnifyingGlass" title="No reports found" body="Try another name." />}
        {shown.map(r => <div key={r.id} className="card pad row"><button className="grow" style={{ textAlign: "left", minWidth: 0 }} onClick={() => go("RP-02", r.id)}><div className="t-title ell">{r.name}</div><div className="t-sub ell">{r.description}</div><div className="row gap8" style={{ marginTop: 6 }}>{r.tags.map(t => <Badge key={t}>{t}</Badge>)}<span className="t-sub">{r.createdBy}</span></div></button>
          <button className="ib" aria-label={r.pinned ? `Unpin ${r.name}` : `Pin ${r.name}`} aria-pressed={!!r.pinned} onClick={() => { setReports(a => a.map(x => x.id === r.id ? { ...x, pinned: !x.pinned } : x)); say(r.pinned ? "Unpinned" : "Pinned"); }}><PushPin size={22} weight={r.pinned ? "fill" : "regular"} color={r.pinned ? "#F59E0B" : undefined} /></button></div>)}
      </StateGate></div></Page>;
}
export function ReportView({ p: id }: { p: string }) {
  const { reports, setReports, deals, accounts, go, back, open, say } = useApp(); const r = reports.find(x => x.id === id)!; const [loading, setLoading] = useState(false);
  if (!r) return <Page><AppBar title="Report" /><Empty title="Report not found" body="" cta="Back" onCta={back} /></Page>;
  const rows = r.module === "Deals" ? deals.slice(0, 8).map(d => [d.name, fmtINR(d.amount), d.stage, d.account, d.contact, `${d.probability}%`, d.closing, d.created]) : accounts.slice(0, 8).map(a => [a.name, a.industry ?? "", a.revenue ?? "", a.employees ?? "", a.website ?? "", a.created]);
  return <Page><AppBar title={r.name} sub={`${r.module} report`} actions={<><IconBtn icon={<Ico n="ArrowClockwise" />} label="Refresh" onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); say("Report refreshed"); }, 900); }} /><IconBtn icon={<DotsThreeVertical size={22} weight="bold" />} label="More actions" onClick={() => open(<ActionMenu title="Report actions" items={[{ icon: "PencilSimple", label: "Edit report", run: () => go("RP-04", id) }, { icon: "DownloadSimple", label: "Export", run: () => say("Export started (prototype)") }, { icon: "Trash", label: "Delete report", danger: true, run: () => open(<Dialog title="Delete this report?" body={`“${r.name}” will be removed.`} confirm="Delete" danger onConfirm={() => { setReports(a => a.filter(x => x.id !== id)); back(); say("Report deleted"); }} />) }]} />)} /></>} />
    <div className="scroll">{loading ? <><div className="skel" style={{ height: 80 }} /><div className="skel" style={{ height: 80 }} /></> : <>
      <Card><div className="t-sub">{r.description}</div><div className="t-sub" style={{ marginTop: 6 }}>{rows.length} rows · Created by {r.createdBy}</div></Card>
      {rows.map((row, i) => <Card key={i}><div className="t-title ell" style={{ marginBottom: 8 }}>{row[0]}</div><Kv items={r.fields.slice(1).map((f, j) => [f, String(row[j + 1] ?? "")] as [string, string])} /></Card>)}</>}</div></Page>;
}
export function ReportForm({ p: id, edit }: { p?: string; edit?: boolean }) {
  const { reports, setReports, back, say } = useApp(); const src = edit ? reports.find(x => x.id === id) : undefined;
  const FIELDS = { Deals: ["Deal Name", "Amount", "Stage", "Account", "Contact", "Probability", "Closing Date", "Created Date"], Accounts: ["Account Name", "Industry", "Revenue", "Employees", "Website", "Created Date"] };
  const [name, setName] = useState(src?.name ?? ""), [mod, setMod] = useState<string>(src?.module ?? "Deals"), [fields, setFields] = useState<string[]>(src?.fields ?? []), [tried, setTried] = useState(false);
  const save = () => { setTried(true); if (!name || !fields.length) return say("Name and at least one field are required", "error");
    if (edit && src) setReports(a => a.map(x => x.id === src.id ? { ...x, name, module: mod as any, fields } : x)); else setReports(a => [{ id: "r" + (a.length + 10), name, description: `${mod} report`, module: mod as any, fields, tags: [mod], lastAccessed: "30 May 2026", createdBy: "PM SDL" }, ...a]);
    say(edit ? "Report updated" : "Report created"); back(); };
  return <Page><AppBar title={edit ? "Edit report" : "New report"} actions={<button className="btn ghost sm" onClick={save}>Save</button>} /><div className="scroll" style={{ paddingBottom: 100 }}>
    <Text label="Report name" v={name} set={setName} req error={tried && !name ? "Name is required" : ""} /><Select label="Primary module" v={mod} set={m => { setMod(m); setFields([]); }} options={["Deals", "Accounts"]} req />
    <Section>Fields</Section>{(FIELDS as any)[mod].map((f: string) => <button key={f} className="menuitem" onClick={() => setFields(x => x.includes(f) ? x.filter(y => y !== f) : [...x, f])}><Check_ on={fields.includes(f)} />{f}</button>)}
    {tried && !fields.length && <span className="errtxt">Select at least one field</span>}
    <p className="helper">The web report builder uses a module graph canvas. On mobile, reports are built with this guided form and relationships are set on the web.</p>
  </div><div style={{ display: "flex", gap: 12, padding: "12px 16px 24px", background: "var(--card)", borderTop: "1px solid var(--border)" }}><button className="btn outline grow" onClick={back}>Cancel</button><button className="btn primary grow" onClick={save}>{edit ? "Save changes" : "Create report"}</button></div></Page>;
}
export const ReportEdit = ({ p }: { p: string }) => <ReportForm p={p} edit />;

/* ───────────── Customer Comms ("coming soon" in the web app) ───────────── */
export function Comms() { return <Page nav="more"><AppBar menu title="Customer Comms" /><div className="scroll"><Empty icon="ChatTeardropText" title="Customer Comms" body="This section is coming soon." /></div></Page>; }

/* ───────────── Settings ───────────── */
export function SettingsHome() {
  const { go, root } = useApp(); const [q, setQ] = useState("");
  return <Page nav="more"><AppBar menu title="Settings" /><div className="scroll"><SearchBar v={q} set={setQ} ph="Search settings" />
    {SETTINGS_GROUPS.map(g => { const items = g.items.filter(([, l]) => l.toLowerCase().includes(q.toLowerCase())); return items.length ? <div key={g.title} style={{ display: "flex", flexDirection: "column", gap: 8 }}><Section>{g.title}</Section><Card pad={false}>{items.map(([k, l], i) => <div key={k}>{i > 0 && <div className="divider" />}<button className="menuitem" style={{ padding: "0 16px" }} onClick={() => go(`ST-${k}`)}>{l}<Ico n="CaretRight" size={18} style={{ marginLeft: "auto", color: "var(--text-faint)" }} /></button></div>)}</Card></div> : null; })}
  </div></Page>;
}
export function PersonalSettings() {
  const { mode, setMode, say } = useApp(); const [n, setN] = useState("PM SDL"), [e] = useState("dmops@socialdnalabs.com"), [ph, setPh] = useState("");
  return <Page><AppBar title="Personal settings" /><div className="scroll"><div style={{ alignSelf: "center" }}><Avatar name={n} size="lg" /></div>
    <Text label="Full name" v={n} set={setN} /><Text label="Email" v={e} set={() => { }} helper="Email can only be changed by an admin." /><Text label="Phone" v={ph} set={setPh} type="tel" />
    <Card><div className="row"><span className="grow t-body">Dark mode</span><Switch on={mode === "dark"} set={b => setMode(b ? "dark" : "light")} label="Dark mode" /></div></Card>
    <button className="btn primary block" onClick={() => say("Settings saved")}>Save changes</button></div></Page>;
}
export function ThemesSettings() {
  const { theme, setTheme, say } = useApp();
  return <Page><AppBar title="Themes" /><div className="scroll"><p className="t-body">A theme changes colours only — never layout or behaviour.</p>
    {THEMES.map(t => <Card key={t.id} onClick={() => { setTheme(t.id); say(`Theme: ${t.name}`); }} style={{ borderColor: theme === t.id ? "var(--brand)" : undefined }}><div className="row"><div style={{ display: "flex" }}>{[t.primary, t.accent, t.secondary].map(c => <span key={c} style={{ width: 24, height: 24, borderRadius: 12, background: c, marginRight: -6, border: "2px solid var(--card)" }} />)}</div><div className="grow" style={{ marginLeft: 10 }}><div className="t-title">{t.name}</div><div className="t-sub">{t.note}</div></div>{theme === t.id && <Ico n="CheckCircle" weight="fill" color="var(--brand)" />}</div></Card>)}</div></Page>;
}
export function DashboardCustomization() {
  const { say } = useApp(); const [on, setOn] = useState(true);
  return <Page><AppBar title="Dashboard customization" /><div className="scroll"><Card><div className="row"><div className="grow"><div className="t-title">Dashboard V1</div><div className="t-sub">Default · visible to all users</div></div><Switch on={on} set={b => { setOn(b); say(b ? "Dashboard active" : "Dashboard hidden"); }} label="Active" /></div></Card>
    <p className="helper">Creating and sharing dashboards (name, share options, global filters, lock) is a guided 5-step flow on the web. Mobile lists and activates dashboards.</p></div></Page>;
}
export function UsersSettings() {
  return <Page><AppBar title="Users" /><div className="scroll">{OWNERS.map((o, i) => <Card key={o}><div className="row"><Avatar name={o} /><div className="grow"><div className="t-title">{o}</div><div className="t-sub">{i === 0 ? "Admin" : "Sales user"}</div></div><Badge tone="success">Active</Badge></div></Card>)}</div></Page>;
}
export function GenericSetting({ title, body, icon }: { title: string; body: string; icon: string }) {
  const { say } = useApp(); return <Page><AppBar title={title} /><div className="scroll"><Empty icon={icon} title={title} body={body} cta="Open on web" onCta={() => say("Opens the web app (prototype)")} /></div></Page>;
}
