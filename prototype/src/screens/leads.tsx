import { useMemo, useState } from "react";
import { Phone, EnvelopeSimple, DotsThreeVertical, SlidersHorizontal, ArrowsDownUp, ThumbsUp, ThumbsDown, Star, Plus, CaretDown, Rows, Kanban } from "@phosphor-icons/react";
import { useApp } from "../navigation/store";
import { AppBar, Page, Avatar, Card, Chips, SearchBar, LeadBadge, Badge, Empty, StateGate, Sheet, Dialog, ActionMenu, Fab, IconBtn, Text, Select, Section, Kv, SectionCard, Switch, Check_, Field, DateField, Ico, ListSkeleton } from "../components/ui";
import { LEAD_STATUSES, LEAD_SOURCES, RATINGS, SALUTATIONS, OWNERS, INDUSTRIES, Lead, LeadStatus, NOTES, TIMELINE, DEAL_STAGES, fmtINR } from "../mock-data/data";

const ratingTone = (r: string) => (r === "Hot" ? "danger" : r === "Warm" ? "warn" : r === "Cold" ? "info" : "neutral");
const SORTS: [keyof Lead | "name", string][] = [["name", "Lead Name"], ["company", "Company"], ["email", "Email"], ["status", "Lead Status"], ["leadSource", "Lead Source"], ["industry", "Industry"], ["rating", "Rating"], ["owner", "Lead Owner"], ["created", "Created Date"]];

export function LeadCard({ l }: { l: Lead }) {
  const { go, say } = useApp();
  return <div className="card pad" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
    <button className="row" style={{ textAlign: "left" }} onClick={() => go("LD-06", l.id)}>
      <Avatar name={l.name} /><div className="grow"><div className="t-title ell">{l.name}</div><div className="t-sub ell">{l.company || "No company"}{l.leadSource ? ` · ${l.leadSource}` : ""}</div></div><LeadBadge s={l.status} />
    </button>
    <div className="row gap8">
      {l.rating && <Badge tone={ratingTone(l.rating)}><Star size={11} weight="fill" />{l.rating}</Badge>}
      <span className="t-sub grow ell">{l.owner} · {l.created}</span>
      <button className="ib" style={{ width: 36, height: 36 }} aria-label={`Call ${l.name}`} onClick={() => l.mobile ? say(`Calling ${l.mobile}…`) : say("No phone number on this lead", "error")}><Phone size={18} /></button>
      <button className="ib" style={{ width: 36, height: 36 }} aria-label={`Email ${l.name}`} onClick={() => l.email ? say(`Composing email to ${l.email}`) : say("No email on this lead", "error")}><EnvelopeSimple size={18} /></button>
    </div>
  </div>;
}

export function LeadsList() {
  const { leads, setLeads, go, open, close, say, forceState } = useApp();
  const [q, setQ] = useState(""), [view, setView] = useState<"list" | "board">("list"), [status, setStatus] = useState<"All" | LeadStatus>("All");
  const [f, setF] = useState({ source: "", rating: "", owner: "" }), [sort, setSort] = useState<{ k: string; dir: 1 | -1 }>({ k: "created", dir: -1 }), [cols, setCols] = useState(["Company", "Lead Source", "Rating", "Owner"]);
  const counts = useMemo(() => Object.fromEntries(["All", ...LEAD_STATUSES].map(s => [s, s === "All" ? leads.length : leads.filter(l => l.status === s).length])), [leads]);
  const shown = useMemo(() => {
    const t = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return leads.filter(l => (status === "All" || l.status === status) && (!f.source || l.leadSource === f.source) && (!f.rating || l.rating === f.rating) && (!f.owner || l.owner === f.owner)
      && t.every(w => [l.name, l.company, l.email, l.mobile, l.owner, l.leadSource].join(" ").toLowerCase().includes(w)))
      .sort((a: any, b: any) => (String(a[sort.k] ?? "").localeCompare(String(b[sort.k] ?? ""), undefined, { numeric: true })) * sort.dir);
  }, [leads, q, status, f, sort]);
  const nf = [f.source, f.rating, f.owner].filter(Boolean).length;
  const filterSheet = () => open(<FilterSheet f={f} onApply={x => { setF(x); close(); say("Filters applied"); }} />);
  const sortSheet = () => open(<Sheet title="Sort by">{SORTS.map(([k, l]) => <button key={k} className="menuitem" onClick={() => { setSort(s => ({ k, dir: s.k === k ? (s.dir === 1 ? -1 : 1) : 1 })); close(); }}>{l}{sort.k === k && <span style={{ marginLeft: "auto", color: "var(--brand)", fontSize: 13 }}>{sort.dir === 1 ? "A → Z" : "Z → A"}</span>}</button>)}</Sheet>);
  const colSheet = () => open(<Sheet title="Fields shown on cards" footer={<button className="btn primary" onClick={close}>Done</button>}>
    {["Company", "Email", "Mobile", "Lead Source", "Rating", "Owner", "Created"].map(c => <button key={c} className="menuitem" onClick={() => setCols(x => x.includes(c) ? x.filter(y => y !== c) : [...x, c])}><Check_ on={cols.includes(c)} />{c}</button>)}
    <p className="helper">Lead Name is always shown.</p></Sheet>);
  return <Page nav="leads" fab={<Fab label="New lead" onClick={() => go("LD-08")} />}>
    <AppBar menu title="Leads" sub={`${shown.length} of ${leads.length}`} actions={<IconBtn icon={<Ico n="DotsThreeVertical" />} label="More" onClick={() => open(<ActionMenu title="Leads" items={[{ icon: "Columns", label: "Fields shown", run: colSheet }, { icon: "DownloadSimple", label: "Export list", run: () => say("Export queued (prototype)") }, { icon: "UploadSimple", label: "Import leads", run: () => say("Import is available on the web app", "error") }]} />)} />} />
    <div className="scroll" style={{ paddingBottom: 96 }}>
      <SearchBar v={q} set={setQ} ph="Search leads" />
      <div className="row gap8">
        <div className="seg grow"><button className={view === "list" ? "on" : ""} onClick={() => setView("list")}>List</button><button className={view === "board" ? "on" : ""} onClick={() => setView("board")}>Board</button></div>
        <button className="chip" onClick={filterSheet}><SlidersHorizontal size={16} />Filter{nf > 0 && <span className="n">({nf})</span>}</button>
        <button className="chip" onClick={sortSheet} aria-label="Sort"><ArrowsDownUp size={16} /></button>
      </div>
      {view === "list" && <Chips items={["All", ...LEAD_STATUSES] as any} v={status} set={setStatus as any} counts={counts} />}
      <StateGate empty={<Empty icon="Lightning" title="No leads yet" body="Create your first lead to start building your pipeline." cta="New lead" onCta={() => go("LD-08")} />}>
        {shown.length === 0 && <Empty icon="MagnifyingGlass" title="No leads found" body="Try different keywords or clear the filters." cta="Clear filters" onCta={() => { setQ(""); setF({ source: "", rating: "", owner: "" }); setStatus("All"); }} />}
        {view === "list" && shown.map(l => <LeadCard key={l.id} l={l} />)}
        {view === "board" && <LeadBoard leads={shown} />}
      </StateGate>
    </div>
  </Page>;
}
function LeadBoard({ leads }: { leads: Lead[] }) {
  const { go } = useApp(); const [col, setCol] = useState<LeadStatus>("New");
  return <>
    <Chips items={LEAD_STATUSES as any} v={col} set={setCol as any} counts={Object.fromEntries(LEAD_STATUSES.map(s => [s, leads.filter(l => l.status === s).length]))} />
    {leads.filter(l => l.status === col).map(l => <LeadCard key={l.id} l={l} />)}
    {!leads.some(l => l.status === col) && <Empty icon="Lightning" title={`No ${col} leads`} body="Leads in this status will appear here." />}
  </>;
}
function FilterSheet({ f, onApply }: { f: { source: string; rating: string; owner: string }; onApply: (f: any) => void }) {
  const [x, setX] = useState(f);
  const pick = (k: string, opts: string[]) => <div className="field"><label>{k === "source" ? "Lead Source" : k === "rating" ? "Rating" : "Lead Owner"}</label><div className="chips" style={{ flexWrap: "wrap", margin: 0, padding: 0, overflow: "visible" }}>{opts.map(o => <button key={o} className={`chip ${(x as any)[k] === o ? "on" : ""}`} onClick={() => setX({ ...x, [k]: (x as any)[k] === o ? "" : o })}>{o}</button>)}</div></div>;
  return <Sheet title="Filter leads" footer={<><button className="btn outline" onClick={() => setX({ source: "", rating: "", owner: "" })}>Reset</button><button className="btn primary" onClick={() => onApply(x)}>Apply</button></>}>
    {pick("source", LEAD_SOURCES)}{pick("rating", RATINGS)}{pick("owner", OWNERS)}</Sheet>;
}

/* ───────────── Lead detail ───────────── */
export function LeadDetail({ p: id }: { p: number }) {
  const { leads, setLeads, go, back, open, close, say, notes, addNote } = useApp();
  const l = leads.find(x => x.id === id)!; const [tab, setTab] = useState<"overview" | "timeline">("overview"); const [note, setNote] = useState("");
  if (!l) return <Page><AppBar title="Lead" /><Empty title="Lead not found" body="It may have been deleted." cta="Back to leads" onCta={back} /></Page>;
  const setStatus = (s: LeadStatus) => { setLeads(a => a.map(x => x.id === id ? { ...x, status: s } : x)); say(`Stage updated to “${s}”`); };
  const ns = notes[`lead:${id}`] ?? [];
  const more = () => open(<ActionMenu title="Lead actions" items={[
    { icon: "PencilSimple", label: "Edit lead", run: () => go("LD-09", id) }, { icon: "Envelope", label: "Send email", run: () => l.email ? say(`Composing email to ${l.email}`) : say("No email on this lead", "error") },
    { icon: "Users", label: "Assign to team", run: () => open(<Sheet title="Assign lead">{OWNERS.map(o => <button key={o} className="menuitem" onClick={() => { setLeads(a => a.map(x => x.id === id ? { ...x, owner: o } : x)); close(); say(`Assigned to ${o}`); }}><Avatar name={o} size="sm" />{o}{o === l.owner && <span className="t-sub" style={{ marginLeft: "auto" }}>Current</span>}</button>)}</Sheet>) },
    { icon: "Copy", label: "Duplicate lead", run: () => { setLeads(a => [{ ...l, id: Math.max(...a.map(x => x.id)) + 1, name: l.name + " (copy)" }, ...a]); say("Lead duplicated"); } },
    { icon: "DownloadSimple", label: "Export as PDF", run: () => say("PDF export started (prototype)") },
    { icon: "Trash", label: "Delete lead", danger: true, run: () => open(<Dialog title="Delete this lead?" body={`“${l.name}” and its notes will be removed. This can't be undone.`} confirm="Delete" danger onConfirm={() => { setLeads(a => a.filter(x => x.id !== id)); back(); say("Lead deleted"); }} />) },
  ]} />);
  const stIdx = LEAD_STATUSES.indexOf(l.status);
  return <Page><AppBar title={l.name} sub="Lead" actions={<><IconBtn icon={<Ico n="PencilSimple" />} label="Edit" onClick={() => go("LD-09", id)} /><IconBtn icon={<DotsThreeVertical size={22} weight="bold" />} label="More actions" onClick={more} /></>} />
    <div className="tabs"><button className={tab === "overview" ? "on" : ""} onClick={() => setTab("overview")}>Overview</button><button className={tab === "timeline" ? "on" : ""} onClick={() => setTab("timeline")}>Timeline</button></div>
    <div className="scroll">
      {tab === "overview" && <>
        <Card><div className="row"><Avatar name={l.name} size="lg" /><div className="grow"><div className="t-title" style={{ fontSize: 18 }}>{l.name}</div><div className="t-sub">{l.title ? `${l.title} · ` : ""}{l.company || "No company"}</div><div className="row gap8" style={{ marginTop: 6 }}><LeadBadge s={l.status} />{l.rating && <Badge tone={ratingTone(l.rating)}>{l.rating}</Badge>}</div></div></div>
          <div className="row gap8" style={{ marginTop: 14 }}>
            <button className="btn tonal grow sm" onClick={() => l.mobile ? say(`Calling ${l.mobile}…`) : say("No phone on this lead", "error")}><Phone size={16} />Call</button>
            <button className="btn tonal grow sm" onClick={() => l.email ? say(`Composing email to ${l.email}`) : say("No email on this lead", "error")}><EnvelopeSimple size={16} />Email</button>
          </div></Card>
        <Card><div className="row" style={{ justifyContent: "space-between", marginBottom: 10 }}><b className="t-title">Lead status</b><div className="row gap8">
          <button className="ib" style={{ background: l.status === "Qualified" ? "var(--success)" : "var(--success-bg)", color: l.status === "Qualified" ? "#fff" : "var(--success)" }} aria-label="Mark as qualified" aria-pressed={l.status === "Qualified"} onClick={() => setStatus("Qualified")}><ThumbsUp size={20} weight={l.status === "Qualified" ? "fill" : "duotone"} /></button>
          <button className="ib" style={{ background: l.status === "Lost" ? "var(--danger)" : "var(--danger-bg)", color: l.status === "Lost" ? "#fff" : "var(--danger)" }} aria-label="Mark as lost" aria-pressed={l.status === "Lost"} onClick={() => open(<Dialog title="Mark lead as lost?" body="You can reopen it later by changing the status." confirm="Mark as lost" danger onConfirm={() => { setStatus("Lost"); close(); }} />)}><ThumbsDown size={20} weight={l.status === "Lost" ? "fill" : "duotone"} /></button></div></div>
          <div className="path" aria-hidden>{LEAD_STATUSES.map((s, i) => <i key={s} className={i < stIdx ? "done" : i === stIdx ? "cur" : ""} />)}</div>
          <button className="btn outline sm block" style={{ marginTop: 12 }} onClick={() => open(<Sheet title="Change status">{LEAD_STATUSES.map(s => <button key={s} className="menuitem" onClick={() => { setStatus(s); close(); }}><LeadBadge s={s} />{s === l.status && <span className="t-sub" style={{ marginLeft: "auto" }}>Current</span>}</button>)}</Sheet>)}>{l.status}<CaretDown size={14} /></button></Card>
        <button className="btn primary block" onClick={() => go("LD-10", id)} disabled={l.converted}><Ico n="ArrowsLeftRight" size={20} />{l.converted ? "Converted" : "Convert to deal"}</button>
        <SectionCard icon="User" title="Personal information"><Kv items={[["Salutation", l.salutation], ["Lead name", l.name], ["Company", l.company], ["Title", l.title]]} /></SectionCard>
        <SectionCard icon="AddressBook" title="Contact details"><Kv items={[["Email", l.email, true], ["Mobile", l.mobile], ["Phone", l.phone], ["Website", l.website]]} /></SectionCard>
        <SectionCard icon="TrendUp" title="Lead details"><Kv items={[["Lead owner", l.owner], ["Created", l.created], ["Lead source", l.leadSource], ["Rating", l.rating], ["Industry", l.industry], ["Employees", l.employees], ["Annual revenue", l.revenue], ["Email opt out", l.emailOptOut ? "Yes" : "No"]]} /></SectionCard>
        <SectionCard icon="Note" title="Notes" action={<Badge>{ns.length}</Badge>}>
          <div style={{ display: "flex", gap: 8 }}><input className="input" placeholder="Add a note" value={note} onChange={e => setNote(e.target.value)} /><button className="btn primary sm" style={{ height: 48 }} disabled={!note.trim()} onClick={() => { addNote(`lead:${id}`, note.trim()); setNote(""); say("Note added"); }}>Add</button></div>
          {ns.length === 0 && <p className="t-sub">No notes yet.</p>}{ns.map(n => <div key={n.id}><div className="t-body">{n.text}</div><div className="t-sub">{n.by} · {n.time}</div></div>)}</SectionCard>
        <SectionCard icon="ClipboardText" title="Tasks" action={<button className="btn ghost sm" onClick={() => go("TK-08", { relatedTo: `${l.name} - Lead` })}>Add</button>}><div className="t-body">Follow up call</div><div className="t-body">Send proposal document</div></SectionCard>
        <SectionCard icon="Phone" title="Calls"><div className="t-body">Call logged — 5 min, no answer</div></SectionCard>
        <SectionCard icon="Envelope" title="Emails"><p className="t-sub">No emails yet.</p></SectionCard>
        <SectionCard icon="Paperclip" title="Attachments" action={<button className="btn ghost sm" onClick={() => say("File picker opens here (prototype)")}>Attach</button>}><p className="t-sub">No attachments.</p></SectionCard>
      </>}
      {tab === "timeline" && <Card><div className="tl">{TIMELINE.map(t => <div key={t.id}><div className="t-title" style={{ fontSize: 14 }}>{t.title}</div><div className="t-sub">{t.by} · {t.time}</div></div>)}</div></Card>}
    </div></Page>;
}

/* ───────────── Create / edit lead ───────────── */
export function LeadForm({ p: id, edit }: { p?: number; edit?: boolean }) {
  const { leads, setLeads, back, say, go, replace } = useApp(); const src = edit ? leads.find(x => x.id === id) : undefined;
  const [first, ...rest] = (src?.name ?? "").split(" ");
  const [s, setS] = useState({ salutation: src?.salutation ?? "", first: first ?? "", last: rest.join(" "), company: src?.company ?? "", title: src?.title ?? "", email: src?.email ?? "", phone: src?.phone ?? "", mobile: src?.mobile ?? "", website: src?.website ?? "", leadSource: src?.leadSource ?? "", status: (src?.status ?? "New") as string, industry: src?.industry ?? "", employees: src?.employees ?? "", revenue: src?.revenue ?? "", rating: src?.rating ?? "", opt: !!src?.emailOptOut });
  const [tried, setTried] = useState(false); const set = (k: string) => (v: any) => setS(x => ({ ...x, [k]: v }));
  const err = { first: !s.first, last: !s.last, company: !s.company, email: !/^\S+@\S+\.\S+$/.test(s.email) };
  const save = () => {
    setTried(true); if (Object.values(err).some(Boolean)) { say("Please fix the highlighted fields", "error"); return; }
    const name = `${s.first} ${s.last}`.trim();
    if (edit && src) { setLeads(a => a.map(x => x.id === id ? { ...x, ...s, name, status: s.status as LeadStatus, emailOptOut: s.opt } : x)); say("Lead updated"); back(); }
    else { const nid = Math.max(...leads.map(x => x.id)) + 1; setLeads(a => [{ id: nid, ...s, name, status: s.status as LeadStatus, owner: "PM SDL", created: "30 May 2026", emailOptOut: s.opt } as Lead, ...a]); say("Lead created"); replace("LD-06", nid); }
  };
  return <Page><AppBar title={edit ? "Edit lead" : "New lead"} actions={<button className="btn ghost sm" onClick={save}>Save</button>} /><div className="scroll" style={{ paddingBottom: 100 }}>
    <Section>Lead information</Section>
    <Select label="Salutation" v={s.salutation} set={set("salutation")} options={SALUTATIONS} />
    <Text label="First name" v={s.first} set={set("first")} req error={tried && err.first ? "First name is required" : ""} />
    <Text label="Last name" v={s.last} set={set("last")} req error={tried && err.last ? "Last name is required" : ""} />
    <Text label="Company" v={s.company} set={set("company")} req error={tried && err.company ? "Company is required" : ""} />
    <Text label="Title / designation" v={s.title} set={set("title")} />
    <Section>Contact details</Section>
    <Text label="Email" v={s.email} set={set("email")} type="email" req error={tried && err.email ? "Enter a valid email address" : ""} />
    <Text label="Phone" v={s.phone} set={set("phone")} type="tel" /><Text label="Mobile" v={s.mobile} set={set("mobile")} type="tel" /><Text label="Website" v={s.website} set={set("website")} />
    <Section>Lead details</Section>
    <Select label="Lead status" v={s.status} set={set("status")} options={LEAD_STATUSES} /><Select label="Lead source" v={s.leadSource} set={set("leadSource")} options={LEAD_SOURCES} />
    <Select label="Industry" v={s.industry} set={set("industry")} options={INDUSTRIES} /><Select label="Rating" v={s.rating} set={set("rating")} options={RATINGS} />
    <Text label="No. of employees" v={s.employees} set={set("employees")} type="tel" /><Text label="Annual revenue (₹)" v={s.revenue} set={set("revenue")} prefix="₹" type="tel" />
    <div className="row"><span className="grow t-body">Email opt out</span><Switch on={s.opt} set={set("opt")} label="Email opt out" /></div>
  </div>
    <div className="sf" style={{ display: "flex", gap: 12, padding: "12px 16px 24px", background: "var(--card)", borderTop: "1px solid var(--border)" }}><button className="btn outline grow" onClick={back}>Cancel</button><button className="btn primary grow" onClick={save}>{edit ? "Save changes" : "Create lead"}</button></div></Page>;
}
export const LeadEdit = ({ p }: { p: number }) => <LeadForm p={p} edit />;

/* ───────────── Convert lead ───────────── */
export function ConvertLead({ p: id }: { p: number }) {
  const { leads, setLeads, setDeals, setContacts, setAccounts, deals, go, back, say } = useApp(); const l = leads.find(x => x.id === id)!;
  const [mkDeal, setMkDeal] = useState(true), [dn, setDn] = useState(`${l.company || l.name} – Deal`), [amt, setAmt] = useState(""), [cd, setCd] = useState(""), [stage, setStage] = useState("Qualification"), [done, setDone] = useState(false), [tried, setTried] = useState(false);
  const bad = mkDeal && (!dn || !amt || !cd);
  if (done) return <Page><AppBar title="Lead converted" onBack={() => go("LD-01")} /><div className="scroll"><Empty icon="CheckCircle" title="Lead converted!" body={`${l.name} was converted to an Account and a Contact${mkDeal ? " with a new Deal" : ""}.`} cta="Open account" onCta={() => go("AC-01")} /><button className="btn outline block" onClick={() => go("LD-01")}>Back to leads</button></div></Page>;
  const run = () => { setTried(true); if (bad) return say("Fill in the deal details", "error");
    setLeads(a => a.map(x => x.id === id ? { ...x, converted: true, status: "Qualified" } : x));
    setAccounts(a => [{ id: a.length + 1, name: l.company || l.name, owner: l.owner, phone: l.phone ?? "", type: "Customer", modifiedBy: "PM SDL", created: "30 May 2026", modified: "30 May 2026" }, ...a]);
    setContacts(a => [{ id: a.length + 1, first: l.name.split(" ")[0], last: l.name.split(" ").slice(1).join(" "), owner: l.owner, email: l.email, phone: l.phone ?? "", mobile: l.mobile, account: l.company || l.name, created: "30 May 2026", modified: "30 May 2026" }, ...a]);
    if (mkDeal) setDeals(a => [{ id: a.length + 1, name: dn, amount: Number(amt.replace(/\D/g, "")), account: l.company || l.name, stage: stage as any, probability: 10, contact: l.name, owner: l.owner, created: "30 May 2026", modified: "30 May 2026", closing: cd }, ...a]);
    setDone(true); say("Lead converted"); };
  return <Page><AppBar title="Convert lead" sub={l.name} /><div className="scroll" style={{ paddingBottom: 100 }}>
    <Card><div className="t-title">Creates automatically</div><p className="t-body" style={{ marginTop: 6 }}>An <b>Account</b> “{l.company || l.name}” and a <b>Contact</b> “{l.name}” will be created from this lead.</p></Card>
    <Card><div className="row"><div className="grow"><div className="t-title">Create a new deal for this account</div><div className="t-sub">Optional</div></div><Switch on={mkDeal} set={setMkDeal} label="Create deal" /></div>
      {mkDeal && <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
        <Text label="Deal name" v={dn} set={setDn} req error={tried && !dn ? "Required" : ""} /><Text label="Amount" v={amt} set={setAmt} req prefix="₹" type="tel" error={tried && !amt ? "Required" : ""} />
        <DateField label="Closing date" v={cd} set={setCd} req error={tried && !cd ? "Required" : ""} /><Select label="Stage" v={stage} set={setStage} options={DEAL_STAGES} req /></div>}</Card>
    <Card><div className="t-sub">Owner of the new records</div><div className="row" style={{ marginTop: 8 }}><Avatar name={l.owner} /><div><div className="t-title">{l.owner}</div><div className="t-sub">Record owner</div></div></div></Card>
  </div><div style={{ display: "flex", gap: 12, padding: "12px 16px 24px", background: "var(--card)", borderTop: "1px solid var(--border)" }}><button className="btn outline grow" onClick={back}>Cancel</button><button className="btn primary grow" onClick={run}>Convert</button></div></Page>;
}
