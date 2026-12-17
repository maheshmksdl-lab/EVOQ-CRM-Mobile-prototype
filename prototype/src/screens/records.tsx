import { useState } from "react";
import { Phone, EnvelopeSimple, DotsThreeVertical, ArrowsDownUp } from "@phosphor-icons/react";
import { useApp } from "../navigation/store";
import { AppBar, Page, Card, SearchBar, Badge, Empty, StateGate, Sheet, Dialog, ActionMenu, Fab, IconBtn, Text, Select, Section, Kv, SectionCard, Avatar, Ico, StageBadge, Chips } from "../components/ui";
import { Contact, Account, SALUTATIONS, OWNERS, LEAD_SOURCES, COUNTRIES, STATES, ACCOUNT_TYPES, INDUSTRIES, RATINGS, fmtINR } from "../mock-data/data";

/* ───────────── Contacts ───────────── */
export function ContactsList() {
  const { contacts, go, open, close } = useApp(); const [q, setQ] = useState(""); const [sort, setSort] = useState<keyof Contact>("first");
  const shown = contacts.filter(c => q.toLowerCase().split(/\s+/).filter(Boolean).every(w => [c.first, c.last, c.email, c.mobile, c.account, c.owner].join(" ").toLowerCase().includes(w))).sort((a, b) => String(a[sort]).localeCompare(String(b[sort])));
  return <Page nav="more" fab={<Fab label="New contact" onClick={() => go("CT-03")} />}><AppBar menu title="Contacts" sub={`${shown.length} contacts`} actions={<IconBtn icon={<ArrowsDownUp size={22} />} label="Sort" onClick={() => open(<Sheet title="Sort by">{([["first", "First name"], ["last", "Last name"], ["owner", "Contact owner"], ["email", "Email"], ["created", "Creation"], ["modified", "Modified"]] as [keyof Contact, string][]).map(([k, l]) => <button key={k} className="menuitem" onClick={() => { setSort(k); close(); }}>{l}{sort === k && <Ico n="Check" size={20} style={{ marginLeft: "auto", color: "var(--brand)" }} />}</button>)}</Sheet>)} />} />
    <div className="scroll" style={{ paddingBottom: 96 }}><SearchBar v={q} set={setQ} ph="Search contacts" />
      <StateGate empty={<Empty icon="AddressBook" title="No contacts yet" body="Add a contact or convert a lead." cta="New contact" onCta={() => go("CT-03")} />}>
        {shown.length === 0 && <Empty icon="MagnifyingGlass" title="No contacts found" body="Try a different name or account." />}
        {shown.map(c => <Card key={c.id} onClick={() => go("CT-02", c.id)}><div className="row"><Avatar name={`${c.first} ${c.last}`} /><div className="grow"><div className="t-title ell">{c.salutation} {c.first} {c.last}</div><div className="t-sub ell">{c.account}{c.title ? ` · ${c.title}` : ""}</div><div className="t-sub ell">{c.email || c.mobile || "No contact info"}</div></div><Ico n="CaretRight" size={18} color="var(--text-faint)" /></div></Card>)}
      </StateGate></div></Page>;
}
export function ContactDetail({ p: id }: { p: number }) {
  const { contacts, setContacts, deals, tasks, go, back, open, say, notes, addNote } = useApp(); const c = contacts.find(x => x.id === id)!; const [note, setNote] = useState("");
  if (!c) return <Page><AppBar title="Contact" /><Empty title="Contact not found" body="" cta="Back" onCta={back} /></Page>;
  const full = `${c.first} ${c.last}`; const dl = deals.filter(d => d.contact === full); const tk = tasks.filter(t => t.contact === full); const ns = notes[`contact:${id}`] ?? [];
  return <Page><AppBar title={full} sub="Contact" actions={<><IconBtn icon={<Ico n="PencilSimple" />} label="Edit" onClick={() => go("CT-04", id)} /><IconBtn icon={<DotsThreeVertical size={22} weight="bold" />} label="More actions" onClick={() => open(<ActionMenu title="Contact actions" items={[{ icon: "Envelope", label: "Send email", run: () => say(`Composing email to ${c.email || "contact"}`) }, { icon: "ClipboardText", label: "Create task", run: () => go("TK-08", { contact: full }) }, { icon: "Handshake", label: "Create deal", run: () => go("DL-03") }, { icon: "Trash", label: "Delete contact", danger: true, run: () => open(<Dialog title="Delete this contact?" body={`${full} will be removed permanently.`} confirm="Delete" danger onConfirm={() => { setContacts(a => a.filter(x => x.id !== id)); back(); say("Contact deleted"); }} />) }]} />)} /></>} />
    <div className="scroll">
      <Card><div className="row"><Avatar name={full} size="lg" /><div className="grow"><div className="t-title" style={{ fontSize: 18 }}>{c.salutation} {full}</div><div className="t-sub">{c.title ? `${c.title} · ` : ""}{c.account}</div></div></div>
        <div className="row gap8" style={{ marginTop: 14 }}><button className="btn tonal grow sm" onClick={() => say(`Calling ${c.mobile || c.phone || "…"}`)}><Phone size={16} />Call</button><button className="btn tonal grow sm" onClick={() => say(`Composing email to ${c.email || "contact"}`)}><EnvelopeSimple size={16} />Email</button></div></Card>
      <SectionCard icon="UserCircle" title="Contact information"><Kv items={[["Contact owner", c.owner], ["Lead source", c.leadSource], ["Account", c.account], ["Title", c.title], ["Department", c.department], ["Reporting to", c.reportingTo], ["Email", c.email, true], ["Phone", c.phone], ["Mobile", c.mobile]]} /></SectionCard>
      <SectionCard icon="MapPin" title="Address information"><Kv items={[["City", c.city], ["State / Province", c.state], ["Country / Region", c.country]]} /></SectionCard>
      <SectionCard icon="ClipboardText" title="Tasks" action={<button className="btn ghost sm" onClick={() => go("TK-08", { contact: full })}>Add</button>}>{tk.length ? tk.map(t => <button key={t.id} className="row" style={{ textAlign: "left" }} onClick={() => go("TK-06", t.id)}><span className="grow t-body ell">{t.subject}</span><span className="t-sub">{t.due}</span></button>) : <p className="t-sub">No tasks.</p>}</SectionCard>
      <SectionCard icon="Handshake" title="Deals" action={<Badge>{dl.length}</Badge>}>{dl.length ? dl.map(d => <button key={d.id} className="row" style={{ textAlign: "left" }} onClick={() => go("DL-02", d.id)}><span className="grow t-body ell">{d.name}</span><StageBadge s={d.stage} /></button>) : <p className="t-sub">No deals.</p>}</SectionCard>
      <SectionCard icon="Note" title="Notes" action={<Badge>{ns.length}</Badge>}><div style={{ display: "flex", gap: 8 }}><input className="input" placeholder="Add a note" value={note} onChange={e => setNote(e.target.value)} /><button className="btn primary sm" style={{ height: 48 }} disabled={!note.trim()} onClick={() => { addNote(`contact:${id}`, note.trim()); setNote(""); say("Note added"); }}>Add</button></div>{ns.map(n => <div key={n.id}><div className="t-body">{n.text}</div><div className="t-sub">{n.by} · {n.time}</div></div>)}</SectionCard>
      <SectionCard icon="Paperclip" title="Attachments"><p className="t-sub">No attachments.</p></SectionCard>
    </div></Page>;
}
export function ContactForm({ p: id, edit }: { p?: number; edit?: boolean }) {
  const { contacts, setContacts, accounts, back, say, replace } = useApp(); const src = edit ? contacts.find(x => x.id === id) : undefined;
  const [s, setS] = useState({ salutation: src?.salutation ?? "", first: src?.first ?? "", last: src?.last ?? "", owner: src?.owner ?? "PM SDL", leadSource: src?.leadSource ?? "", account: src?.account ?? "", email: src?.email ?? "", title: src?.title ?? "", phone: src?.phone ?? "", department: src?.department ?? "", mobile: src?.mobile ?? "", reportingTo: src?.reportingTo ?? "", country: src?.country ?? "India", state: src?.state ?? "", city: src?.city ?? "" });
  const [tried, setTried] = useState(false); const set = (k: string) => (v: string) => setS(x => ({ ...x, [k]: v }));
  const bad = { last: !s.last, email: s.email !== "" && !/^\S+@\S+\.\S+$/.test(s.email) };
  const save = () => { setTried(true); if (bad.last || bad.email) return say("Please fix the highlighted fields", "error");
    if (edit && src) { setContacts(a => a.map(x => x.id === id ? { ...x, ...s, modified: "30 May 2026" } : x)); say("Contact updated"); back(); }
    else { const nid = Math.max(...contacts.map(x => x.id)) + 1; setContacts(a => [{ id: nid, ...s, created: "30 May 2026", modified: "30 May 2026" }, ...a]); say("Contact created"); replace("CT-02", nid); } };
  return <Page><AppBar title={edit ? "Edit contact" : "New contact"} actions={<button className="btn ghost sm" onClick={save}>Save</button>} /><div className="scroll" style={{ paddingBottom: 100 }}>
    <Section>Contact information</Section><Select label="Salutation" v={s.salutation} set={set("salutation")} options={SALUTATIONS} /><Text label="First name" v={s.first} set={set("first")} /><Text label="Last name" v={s.last} set={set("last")} req error={tried && bad.last ? "Last name is required" : ""} />
    <Select label="Contact owner" v={s.owner} set={set("owner")} options={OWNERS} /><Select label="Lead source" v={s.leadSource} set={set("leadSource")} options={LEAD_SOURCES} /><Select label="Account name" v={s.account} set={set("account")} options={accounts.map(a => a.name)} />
    <Text label="Email" v={s.email} set={set("email")} type="email" error={tried && bad.email ? "Enter a valid email address" : ""} /><Text label="Title" v={s.title} set={set("title")} /><Text label="Department" v={s.department} set={set("department")} />
    <Text label="Phone" v={s.phone} set={set("phone")} type="tel" /><Text label="Mobile" v={s.mobile} set={set("mobile")} type="tel" /><Select label="Reporting to" v={s.reportingTo} set={set("reportingTo")} options={OWNERS} />
    <Section>Address information</Section><Select label="Country / Region" v={s.country} set={set("country")} options={COUNTRIES} /><Select label="State / Province" v={s.state} set={set("state")} options={STATES} /><Text label="City" v={s.city} set={set("city")} />
  </div><div style={{ display: "flex", gap: 12, padding: "12px 16px 24px", background: "var(--card)", borderTop: "1px solid var(--border)" }}><button className="btn outline grow" onClick={back}>Cancel</button><button className="btn primary grow" onClick={save}>{edit ? "Save changes" : "Create contact"}</button></div></Page>;
}
export const ContactEdit = ({ p }: { p: number }) => <ContactForm p={p} edit />;

/* ───────────── Accounts ───────────── */
export function AccountsList() {
  const { accounts, go } = useApp(); const [q, setQ] = useState(""); const [type, setType] = useState("All");
  const shown = accounts.filter(a => (type === "All" || a.type === type) && q.toLowerCase().split(/\s+/).filter(Boolean).every(w => [a.name, a.owner, a.phone, a.type, a.industry ?? ""].join(" ").toLowerCase().includes(w)));
  return <Page nav="more" fab={<Fab label="New account" onClick={() => go("AC-03")} />}><AppBar menu title="Accounts" sub={`${shown.length} accounts`} />
    <div className="scroll" style={{ paddingBottom: 96 }}><SearchBar v={q} set={setQ} ph="Search accounts" /><Chips items={["All", "Customer", "Prospect", "Partner"] as any} v={type as any} set={setType as any} />
      <StateGate empty={<Empty icon="Buildings" title="No accounts yet" body="Accounts are the companies you sell to." cta="New account" onCta={() => go("AC-03")} />}>
        {shown.length === 0 && <Empty icon="MagnifyingGlass" title="No accounts found" body="Try a different search or type." />}
        {shown.map(a => <Card key={a.id} onClick={() => go("AC-02", a.id)}><div className="row"><Avatar name={a.name} /><div className="grow"><div className="t-title ell">{a.name}</div><div className="t-sub ell">{a.owner}{a.phone ? ` · ${a.phone}` : ""}</div></div><Badge tone={a.type === "Customer" ? "success" : "info"}>{a.type}</Badge></div></Card>)}
      </StateGate></div></Page>;
}
export function AccountDetail({ p: id }: { p: number }) {
  const { accounts, setAccounts, deals, contacts, tasks, go, back, open, say, notes, addNote } = useApp(); const a = accounts.find(x => x.id === id)!; const [note, setNote] = useState("");
  if (!a) return <Page><AppBar title="Account" /><Empty title="Account not found" body="" cta="Back" onCta={back} /></Page>;
  const dl = deals.filter(d => d.account === a.name), ct = contacts.filter(c => c.account === a.name), tk = tasks.filter(t => t.relatedTo.startsWith(a.name)); const ns = notes[`account:${id}`] ?? [];
  return <Page><AppBar title={a.name} sub="Account" actions={<><IconBtn icon={<Ico n="PencilSimple" />} label="Edit" onClick={() => go("AC-04", id)} /><IconBtn icon={<DotsThreeVertical size={22} weight="bold" />} label="More actions" onClick={() => open(<ActionMenu title="Account actions" items={[{ icon: "Handshake", label: "Create deal", run: () => go("DL-03") }, { icon: "UserPlus", label: "Add contact", run: () => go("CT-03") }, { icon: "Trash", label: "Delete account", danger: true, run: () => open(<Dialog title="Delete this account?" body={`${a.name} will be removed permanently.`} confirm="Delete" danger onConfirm={() => { setAccounts(l => l.filter(x => x.id !== id)); back(); say("Account deleted"); }} />) }]} />)} /></>} />
    <div className="scroll">
      <Card><div className="row"><Avatar name={a.name} size="lg" /><div className="grow"><div className="t-title" style={{ fontSize: 18 }}>{a.name}</div><div className="t-sub">{a.industry ?? "—"}</div><div className="row gap8" style={{ marginTop: 6 }}><Badge tone="success">{a.type}</Badge>{a.rating && <Badge tone={a.rating === "Hot" ? "danger" : "warn"}>{a.rating}</Badge>}</div></div></div></Card>
      <SectionCard icon="Buildings" title="Account information"><Kv items={[["Account owner", a.owner], ["Account type", a.type], ["Phone", a.phone], ["Website", a.website], ["Industry", a.industry], ["Rating", a.rating], ["Annual revenue", a.revenue], ["Employees", a.employees], ["Modified by", a.modifiedBy], ["Modified", a.modified]]} /></SectionCard>
      <SectionCard icon="MapPin" title="Address information"><Kv items={[["City", a.city], ["State / Province", a.state], ["Country / Region", a.country]]} /></SectionCard>
      <SectionCard icon="Tag" title="Description"><div className="t-body">{a.description || "—"}</div></SectionCard>
      <SectionCard icon="Handshake" title="Deals" action={<Badge>{dl.length}</Badge>}>{dl.length ? dl.map(d => <button key={d.id} className="row" style={{ textAlign: "left" }} onClick={() => go("DL-02", d.id)}><span className="grow t-body ell">{d.name}</span><b style={{ fontSize: 13 }}>{fmtINR(d.amount)}</b></button>) : <p className="t-sub">No deals.</p>}</SectionCard>
      <SectionCard icon="UserCircle" title="Contacts" action={<Badge>{ct.length}</Badge>}>{ct.length ? ct.map(c => <button key={c.id} className="row" style={{ textAlign: "left" }} onClick={() => go("CT-02", c.id)}><Avatar name={`${c.first} ${c.last}`} size="sm" /><span className="grow t-body ell">{c.first} {c.last}</span></button>) : <p className="t-sub">No contacts.</p>}</SectionCard>
      <SectionCard icon="ClipboardText" title="Tasks" action={<button className="btn ghost sm" onClick={() => go("TK-08", { relatedTo: `${a.name} - Account` })}>Add</button>}>{tk.length ? tk.map(t => <button key={t.id} className="row" style={{ textAlign: "left" }} onClick={() => go("TK-06", t.id)}><span className="grow t-body ell">{t.subject}</span><span className="t-sub">{t.due}</span></button>) : <p className="t-sub">No tasks.</p>}</SectionCard>
      <SectionCard icon="Note" title="Notes" action={<Badge>{ns.length}</Badge>}><div style={{ display: "flex", gap: 8 }}><input className="input" placeholder="Add a note" value={note} onChange={e => setNote(e.target.value)} /><button className="btn primary sm" style={{ height: 48 }} disabled={!note.trim()} onClick={() => { addNote(`account:${id}`, note.trim()); setNote(""); say("Note added"); }}>Add</button></div>{ns.map(n => <div key={n.id}><div className="t-body">{n.text}</div><div className="t-sub">{n.by} · {n.time}</div></div>)}</SectionCard>
      <SectionCard icon="Buildings" title="Member accounts"><p className="t-sub">No member accounts.</p></SectionCard>
      <SectionCard icon="Paperclip" title="Attachments"><p className="t-sub">No attachments.</p></SectionCard>
    </div></Page>;
}
export function AccountForm({ p: id, edit }: { p?: number; edit?: boolean }) {
  const { accounts, setAccounts, back, say, replace } = useApp(); const src = edit ? accounts.find(x => x.id === id) : undefined;
  const [s, setS] = useState({ name: src?.name ?? "", owner: src?.owner ?? "PM SDL", phone: src?.phone ?? "", website: src?.website ?? "", type: src?.type ?? "", industry: src?.industry ?? "", rating: src?.rating ?? "", revenue: src?.revenue ?? "", employees: src?.employees ?? "", description: src?.description ?? "", country: src?.country ?? "India", state: src?.state ?? "", city: src?.city ?? "" });
  const [tried, setTried] = useState(false); const set = (k: string) => (v: string) => setS(x => ({ ...x, [k]: v }));
  const save = () => { setTried(true); if (!s.name) return say("Account name is required", "error");
    if (edit && src) { setAccounts(a => a.map(x => x.id === id ? { ...x, ...s, modified: "30 May 2026" } : x)); say("Account updated"); back(); }
    else { const nid = Math.max(...accounts.map(x => x.id)) + 1; setAccounts(a => [{ id: nid, ...s, modifiedBy: "PM SDL", created: "30 May 2026", modified: "30 May 2026" }, ...a]); say("Account created"); replace("AC-02", nid); } };
  return <Page><AppBar title={edit ? "Edit account" : "New account"} actions={<button className="btn ghost sm" onClick={save}>Save</button>} /><div className="scroll" style={{ paddingBottom: 100 }}>
    <Section>Account information</Section><Text label="Account name" v={s.name} set={set("name")} req error={tried && !s.name ? "Account name is required" : ""} /><Select label="Account owner" v={s.owner} set={set("owner")} options={OWNERS} />
    <Text label="Phone" v={s.phone} set={set("phone")} type="tel" /><Text label="Website" v={s.website} set={set("website")} /><Select label="Account type" v={s.type} set={set("type")} options={ACCOUNT_TYPES} /><Select label="Industry" v={s.industry} set={set("industry")} options={INDUSTRIES} /><Select label="Rating" v={s.rating} set={set("rating")} options={RATINGS} />
    <Text label="Annual revenue (₹)" v={s.revenue} set={set("revenue")} prefix="₹" type="tel" /><Text label="No. of employees" v={s.employees} set={set("employees")} type="tel" />
    <Section>Address information</Section><Select label="Country / Region" v={s.country} set={set("country")} options={COUNTRIES} /><Select label="State / Province" v={s.state} set={set("state")} options={STATES} /><Text label="City" v={s.city} set={set("city")} />
    <Section>Description</Section><Text label="Description" v={s.description} set={set("description")} area />
  </div><div style={{ display: "flex", gap: 12, padding: "12px 16px 24px", background: "var(--card)", borderTop: "1px solid var(--border)" }}><button className="btn outline grow" onClick={back}>Cancel</button><button className="btn primary grow" onClick={save}>{edit ? "Save changes" : "Create account"}</button></div></Page>;
}
export const AccountEdit = ({ p }: { p: number }) => <AccountForm p={p} edit />;
