import { useMemo, useState } from "react";
import { DotsThreeVertical, SlidersHorizontal, ArrowsDownUp, ThumbsUp, ThumbsDown, CaretRight } from "@phosphor-icons/react";
import { useApp } from "../navigation/store";
import { AppBar, Page, Card, Chips, SearchBar, StageBadge, Badge, Empty, StateGate, Sheet, Dialog, ActionMenu, Fab, IconBtn, Text, Select, DateField, Section, Kv, SectionCard, Avatar, Ico } from "../components/ui";
import { DEAL_STAGES, STAGE_PROB, STAGE_SHORT, Deal, DealStage, OWNERS, LEAD_SOURCES, fmtINR } from "../mock-data/data";

export function DealCard({ d }: { d: Deal }) {
  const { go } = useApp(); const idx = DEAL_STAGES.indexOf(d.stage);
  return <Card onClick={() => go("DL-02", d.id)}>
    <div className="row"><div className="grow"><div className="t-title ell">{d.name}</div><div className="t-sub ell">{d.account}{d.contact ? ` · ${d.contact}` : ""}</div></div><b style={{ color: "var(--heading)", fontSize: 16 }}>{fmtINR(d.amount)}</b></div>
    <div className="path" style={{ margin: "12px 0 8px" }} aria-hidden>{DEAL_STAGES.map((s, i) => <i key={s} className={i < idx ? "done" : i === idx ? "cur" : ""} />)}</div>
    <div className="row"><StageBadge s={d.stage} /><span className="t-sub">{d.probability}%</span><span className="t-sub grow ell" style={{ textAlign: "right" }}>Close {d.closing}</span><Avatar name={d.owner} size="sm" /></div>
  </Card>;
}

export function DealsList() {
  const { deals, go, open, close, say } = useApp();
  const [q, setQ] = useState(""), [stage, setStage] = useState<"All" | DealStage>("All"), [sort, setSort] = useState<{ k: keyof Deal; dir: 1 | -1 }>({ k: "modified", dir: -1 }), [owner, setOwner] = useState("");
  const counts = useMemo(() => Object.fromEntries(["All", ...DEAL_STAGES].map(s => [s, s === "All" ? deals.length : deals.filter(d => d.stage === s).length])), [deals]);
  const shown = deals.filter(d => (stage === "All" || d.stage === stage) && (!owner || d.owner === owner) && q.toLowerCase().split(/\s+/).filter(Boolean).every(w => [d.name, d.account, d.contact, d.stage, d.owner].join(" ").toLowerCase().includes(w)))
    .sort((a, b) => (typeof a[sort.k] === "number" ? (a[sort.k] as number) - (b[sort.k] as number) : String(a[sort.k]).localeCompare(String(b[sort.k]), undefined, { numeric: true })) * sort.dir);
  const total = shown.reduce((s, d) => s + d.amount, 0);
  return <Page nav="deals" fab={<Fab label="New deal" onClick={() => go("DL-03")} />}>
    <AppBar menu title="Deals" sub={`${shown.length} deals · ${fmtINR(total)}`} />
    <div className="scroll" style={{ paddingBottom: 96 }}>
      <SearchBar v={q} set={setQ} ph="Search deals" />
      <div className="row gap8">
        <button className="chip grow" style={{ justifyContent: "center" }} onClick={() => open(<Sheet title="Deal owner" footer={<button className="btn primary" onClick={close}>Done</button>}>{["", ...OWNERS].map(o => <button key={o} className="menuitem" onClick={() => setOwner(o)}>{o || "All owners"}{owner === o && <Ico n="Check" size={20} style={{ marginLeft: "auto", color: "var(--brand)" }} />}</button>)}</Sheet>)}><SlidersHorizontal size={16} />{owner || "All owners"}</button>
        <button className="chip grow" style={{ justifyContent: "center" }} onClick={() => open(<Sheet title="Sort by">{([["modified", "Modified"], ["amount", "Amount"], ["closing", "Closing date"], ["name", "Deal name"], ["account", "Account"], ["probability", "Probability"]] as [keyof Deal, string][]).map(([k, l]) => <button key={k} className="menuitem" onClick={() => { setSort(s => ({ k, dir: s.k === k && s.dir === -1 ? 1 : -1 })); close(); }}>{l}{sort.k === k && <span style={{ marginLeft: "auto", color: "var(--brand)", fontSize: 13 }}>{sort.dir === 1 ? "Low → High" : "High → Low"}</span>}</button>)}</Sheet>)}><ArrowsDownUp size={16} />Sort</button>
      </div>
      <Chips items={["All", ...DEAL_STAGES] as any} v={stage} set={setStage as any} counts={counts} />
      <StateGate empty={<Empty icon="Handshake" title="No deals yet" body="Create a deal or convert a qualified lead." cta="New deal" onCta={() => go("DL-03")} />}>
        {shown.length === 0 && <Empty icon="Handshake" title="No deals found" body="No deals match this stage or search." cta="Show all" onCta={() => { setStage("All"); setQ(""); setOwner(""); }} />}
        {shown.map(d => <DealCard key={d.id} d={d} />)}
      </StateGate>
    </div></Page>;
}

export function DealDetail({ p: id }: { p: number }) {
  const { deals, setDeals, go, back, open, close, say, notes, addNote } = useApp(); const d = deals.find(x => x.id === id)!; const [note, setNote] = useState("");
  if (!d) return <Page><AppBar title="Deal" /><Empty title="Deal not found" body="" cta="Back" onCta={back} /></Page>;
  const idx = DEAL_STAGES.indexOf(d.stage); const ns = notes[`deal:${id}`] ?? [];
  const move = (s: DealStage) => { setDeals(a => a.map(x => x.id === id ? { ...x, stage: s, probability: STAGE_PROB[s], lost: false } : x)); say(`Moved to ${s}`); };
  return <Page><AppBar title={d.name} sub="Deal" actions={<><IconBtn icon={<Ico n="PencilSimple" />} label="Edit" onClick={() => go("DL-04", id)} /><IconBtn icon={<DotsThreeVertical size={22} weight="bold" />} label="More options" onClick={() => open(<ActionMenu title="Deal actions" items={[
    { icon: "PencilSimple", label: "Edit deal", run: () => go("DL-04", id) }, { icon: "Copy", label: "Clone deal", run: () => { setDeals(a => [{ ...d, id: a.length + 1, name: d.name + " (copy)" }, ...a]); say("Deal cloned"); } },
    { icon: "Trash", label: "Delete deal", danger: true, run: () => open(<Dialog title="Delete this deal?" body={`“${d.name}” will be removed permanently.`} confirm="Delete" danger onConfirm={() => { setDeals(a => a.filter(x => x.id !== id)); back(); say("Deal deleted"); }} />) }]} />)} /></>} />
    <div className="scroll">
      <Card><div className="t-sub">Amount</div><div style={{ fontSize: 28, fontWeight: 700, color: "var(--heading)" }}>{fmtINR(d.amount)}</div>
        <div className="row gap8" style={{ marginTop: 8 }}><StageBadge s={d.stage} />{d.lost && <Badge tone="danger">Lost</Badge>}<span className="t-sub">{d.probability}% probability</span></div></Card>
      <Card><div className="row" style={{ justifyContent: "space-between", marginBottom: 12 }}><b className="t-title">Pipeline stage</b><div className="row gap8">
        <button className="ib" aria-label="Mark as won" style={{ background: "var(--success-bg)", color: "var(--success)" }} onClick={() => move("Closed Won")}><ThumbsUp size={20} weight="duotone" /></button>
        <button className="ib" aria-label="Mark as lost" style={{ background: "var(--danger-bg)", color: "var(--danger)" }} onClick={() => open(<Dialog title="Mark deal as lost?" body="The deal stays in the list flagged as lost." confirm="Mark as lost" danger onConfirm={() => { setDeals(a => a.map(x => x.id === id ? { ...x, lost: true } : x)); close(); say("Deal marked as lost"); }} />)}><ThumbsDown size={20} weight="duotone" /></button></div></div>
        <div className="path" style={{ marginBottom: 12 }}>{DEAL_STAGES.map((s, i) => <i key={s} className={i < idx ? "done" : i === idx ? "cur" : ""} />)}</div>
        <button className="btn tonal block" onClick={() => open(<Sheet title="Move to stage">{DEAL_STAGES.map((s, i) => <button key={s} className="menuitem" onClick={() => { move(s); close(); }}><span className="check" style={{ background: i <= idx ? "var(--brand)" : "transparent", borderColor: i <= idx ? "var(--brand)" : undefined, borderRadius: 12 }}>{i <= idx ? <Ico n="Check" size={13} weight="bold" /> : null}</span>{s}<span className="t-sub" style={{ marginLeft: "auto" }}>{STAGE_PROB[s]}%</span></button>)}</Sheet>)}>Move stage <CaretRight size={16} /></button>
        {idx < DEAL_STAGES.length - 1 && <button className="btn primary block" style={{ marginTop: 8 }} onClick={() => move(DEAL_STAGES[idx + 1])}>Advance to {STAGE_SHORT[DEAL_STAGES[idx + 1]]}</button>}</Card>
      <SectionCard icon="Handshake" title="Deal information"><Kv items={[["Deal owner", d.owner], ["Account", d.account], ["Contact", d.contact], ["Closing date", d.closing], ["Type", d.type], ["Lead source", d.leadSource], ["Next step", d.nextStep, true], ["Expected revenue", fmtINR(Math.round(d.amount * d.probability / 100))], ["Created", d.created], ["Modified", d.modified]]} /></SectionCard>
      <SectionCard icon="Tag" title="Description"><div className="t-body">{d.description || "—"}</div></SectionCard>
      <SectionCard icon="Note" title="Notes" action={<Badge>{ns.length}</Badge>}><div style={{ display: "flex", gap: 8 }}><input className="input" placeholder="Add a note" value={note} onChange={e => setNote(e.target.value)} /><button className="btn primary sm" style={{ height: 48 }} disabled={!note.trim()} onClick={() => { addNote(`deal:${id}`, note.trim()); setNote(""); say("Note added"); }}>Add</button></div>{ns.map(n => <div key={n.id}><div className="t-body">{n.text}</div><div className="t-sub">{n.by} · {n.time}</div></div>)}</SectionCard>
      <SectionCard icon="Paperclip" title="Attachments" action={<button className="btn ghost sm" onClick={() => say("File picker opens here (prototype)")}>Attach</button>}><p className="t-sub">No attachments.</p></SectionCard>
    </div></Page>;
}

export function DealForm({ p: id, edit }: { p?: number; edit?: boolean }) {
  const { deals, setDeals, accounts, contacts, back, say, replace } = useApp(); const src = edit ? deals.find(x => x.id === id) : undefined;
  const [s, setS] = useState({ name: src?.name ?? "", amount: src ? String(src.amount) : "", owner: src?.owner ?? "PM SDL", closing: src?.closing ?? "", account: src?.account ?? "", stage: (src?.stage ?? "Qualification") as string, type: src?.type ?? "", nextStep: src?.nextStep ?? "", leadSource: src?.leadSource ?? "", contact: src?.contact ?? "", description: src?.description ?? "" });
  const [tried, setTried] = useState(false); const set = (k: string) => (v: string) => setS(x => ({ ...x, [k]: v }));
  const bad = { name: !s.name, amount: !s.amount, closing: !s.closing, account: !s.account };
  const prob = STAGE_PROB[s.stage as DealStage]; const amt = Number(s.amount.replace(/\D/g, ""));
  const save = () => { setTried(true); if (Object.values(bad).some(Boolean)) return say("Please fix the highlighted fields", "error");
    if (edit && src) { setDeals(a => a.map(x => x.id === id ? { ...x, ...s, amount: amt, stage: s.stage as DealStage, probability: prob, modified: "30 May 2026" } : x)); say("Deal updated"); back(); }
    else { const nid = Math.max(...deals.map(x => x.id)) + 1; setDeals(a => [{ id: nid, ...s, amount: amt, stage: s.stage as DealStage, probability: prob, created: "30 May 2026", modified: "30 May 2026" }, ...a]); say("Deal created"); replace("DL-02", nid); } };
  return <Page><AppBar title={edit ? "Edit deal" : "New deal"} actions={<button className="btn ghost sm" onClick={save}>Save</button>} /><div className="scroll" style={{ paddingBottom: 100 }}>
    <Section>Deal information</Section>
    <Text label="Deal name" v={s.name} set={set("name")} req error={tried && bad.name ? "Deal name is required" : ""} /><Text label="Amount" v={s.amount} set={set("amount")} req prefix="₹" type="tel" error={tried && bad.amount ? "Amount is required" : ""} />
    <Select label="Deal owner" v={s.owner} set={set("owner")} options={OWNERS} /><DateField label="Closing date" v={s.closing} set={set("closing")} req error={tried && bad.closing ? "Closing date is required" : ""} />
    <Select label="Account name" v={s.account} set={set("account")} options={accounts.map(a => a.name)} req error={tried && bad.account ? "Select an account" : ""} />
    <Select label="Stage" v={s.stage} set={set("stage")} options={DEAL_STAGES} req /><Select label="Type" v={s.type} set={set("type")} options={["Existing Business", "New Business"]} />
    <Text label="Next step" v={s.nextStep} set={set("nextStep")} /><Text label="Probability (%)" v={String(prob)} set={() => { }} helper="Set automatically from the stage." />
    <Select label="Lead source" v={s.leadSource} set={set("leadSource")} options={LEAD_SOURCES} /><Text label="Expected revenue" v={fmtINR(Math.round(amt * prob / 100))} set={() => { }} helper="Amount × probability." />
    <Select label="Contact name" v={s.contact} set={set("contact")} options={contacts.map(c => `${c.first} ${c.last}`)} />
    <Text label="Description" v={s.description} set={set("description")} area />
  </div><div style={{ display: "flex", gap: 12, padding: "12px 16px 24px", background: "var(--card)", borderTop: "1px solid var(--border)" }}><button className="btn outline grow" onClick={back}>Cancel</button><button className="btn primary grow" onClick={save}>{edit ? "Save changes" : "Create deal"}</button></div></Page>;
}
export const DealEdit = ({ p }: { p: number }) => <DealForm p={p} edit />;
