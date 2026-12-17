import { useState } from "react";
import { DotsThreeVertical, ArrowsDownUp, Phone, Calendar, Envelope, CheckCircle, Circle, Quotes } from "@phosphor-icons/react";
import { useApp } from "../navigation/store";
import { AppBar, Page, Card, SearchBar, Badge, Empty, StateGate, Sheet, Dialog, ActionMenu, Fab, IconBtn, Text, Select, DateField, Section, Kv, SectionCard, Ico, PriBadge, TaskStatusBadge, Chips } from "../components/ui";
import { Task, TASK_TYPES, TASK_STATUSES, PRIORITIES, OWNERS } from "../mock-data/data";

const TYPE_ICON: Record<string, any> = { Task: CheckCircle, Call: Phone, Email: Envelope, Quote: Quotes, Meeting: Calendar };
export function TasksList() {
  const { tasks, setTasks, go, open, close, say } = useApp(); const [q, setQ] = useState(""); const [st, setSt] = useState("All"); const [sort, setSort] = useState<"due" | "priority" | "subject">("due");
  const pr = (p: string) => ({ High: 0, Medium: 1, Low: 2 } as any)[p] ?? 3;
  const shown = tasks.filter(t => (st === "All" || t.status === st) && q.toLowerCase().split(/\s+/).filter(Boolean).every(w => [t.subject, t.type, t.contact, t.relatedTo].join(" ").toLowerCase().includes(w)))
    .sort((a, b) => sort === "priority" ? pr(a.priority) - pr(b.priority) : sort === "subject" ? a.subject.localeCompare(b.subject) : new Date(a.due).getTime() - new Date(b.due).getTime());
  const counts = Object.fromEntries(["All", ...TASK_STATUSES].map(s => [s, s === "All" ? tasks.length : tasks.filter(t => t.status === s).length]));
  return <Page nav="tasks" fab={<Fab label="New task" onClick={() => go("TK-08")} />}>
    <AppBar menu title="Tasks" sub={`${shown.length} tasks`} actions={<IconBtn icon={<ArrowsDownUp size={22} />} label="Sort" onClick={() => open(<Sheet title="Sort by">{([["due", "Due date"], ["priority", "Priority"], ["subject", "Subject"]] as const).map(([k, l]) => <button key={k} className="menuitem" onClick={() => { setSort(k); close(); }}>{l}{sort === k && <Ico n="Check" size={20} style={{ marginLeft: "auto", color: "var(--brand)" }} />}</button>)}</Sheet>)} />} />
    <div className="scroll" style={{ paddingBottom: 96 }}><SearchBar v={q} set={setQ} ph="Search tasks" /><Chips items={["All", ...TASK_STATUSES] as any} v={st as any} set={setSt as any} counts={counts} />
      <StateGate empty={<Empty icon="CheckCircle" title="No tasks" body="Schedule calls, meetings and follow-ups." cta="New task" onCta={() => go("TK-08")} />}>
        {shown.length === 0 && <Empty icon="CheckCircle" title="No tasks found" body="Nothing matches this filter." />}
        {shown.map(t => { const I = TYPE_ICON[t.type] ?? CheckCircle; return <div key={t.id} className="card pad row">
          <button className="ib" aria-label={t.status === "Completed" ? "Mark as not done" : "Mark as done"} onClick={() => { setTasks(a => a.map(x => x.id === t.id ? { ...x, status: x.status === "Completed" ? "Todo" : "Completed" } : x)); say(t.status === "Completed" ? "Task reopened" : "Task completed"); }}>{t.status === "Completed" ? <CheckCircle size={26} weight="fill" color="var(--success)" /> : <Circle size={26} />}</button>
          <button className="grow" style={{ textAlign: "left", minWidth: 0 }} onClick={() => go("TK-06", t.id)}><div className="t-title ell" style={{ textDecoration: t.status === "Completed" ? "line-through" : "none" }}>{t.subject}</div>
            <div className="t-sub ell"><I size={12} style={{ verticalAlign: -1 }} /> {t.type} · Due {t.due}{t.relatedTo ? ` · ${t.relatedTo}` : ""}</div><div className="row gap8" style={{ marginTop: 6 }}><TaskStatusBadge s={t.status} /><PriBadge s={t.priority} /></div></button></div>; })}
      </StateGate></div></Page>;
}
export function TaskDetail({ p: id }: { p: number }) {
  const { tasks, setTasks, go, back, open, close, say } = useApp(); const t = tasks.find(x => x.id === id)!;
  if (!t) return <Page><AppBar title="Task" /><Empty title="Task not found" body="" cta="Back" onCta={back} /></Page>;
  const setStatus = (s: string) => { setTasks(a => a.map(x => x.id === id ? { ...x, status: s } : x)); say(`Status: ${s}`); };
  return <Page><AppBar title={t.subject} sub={t.type} actions={<><IconBtn icon={<Ico n="PencilSimple" />} label="Edit" onClick={() => go("TK-07", id)} /><IconBtn icon={<DotsThreeVertical size={22} weight="bold" />} label="More actions" onClick={() => open(<ActionMenu title="Task actions" items={[{ icon: "CheckCircle", label: "Mark completed", run: () => setStatus("Completed") }, { icon: "PencilSimple", label: "Edit task", run: () => go("TK-07", id) }, { icon: "Trash", label: "Delete task", danger: true, run: () => open(<Dialog title="Delete this task?" body="This can't be undone." confirm="Delete" danger onConfirm={() => { setTasks(a => a.filter(x => x.id !== id)); back(); say("Task deleted"); }} />) }]} />)} /></>} />
    <div className="scroll"><Card><div className="row gap8"><TaskStatusBadge s={t.status} /><PriBadge s={t.priority} /></div>
      <button className="btn tonal block" style={{ marginTop: 12 }} onClick={() => open(<Sheet title="Change status">{TASK_STATUSES.map(s => <button key={s} className="menuitem" onClick={() => { setStatus(s); close(); }}>{s}{t.status === s && <Ico n="Check" size={20} style={{ marginLeft: "auto", color: "var(--brand)" }} />}</button>)}</Sheet>)}>Change status</button></Card>
      <SectionCard icon="ClipboardText" title="Task information"><Kv items={[["Type", t.type], ["Subject", t.subject], ["Due date", t.due], ["Status", t.status], ["Priority", t.priority], ["Contact", t.contact], ["Related to", t.relatedTo], ["Reminder", t.reminder], ["Task owner", t.owner]]} /></SectionCard>
      <SectionCard icon="Tag" title="Description"><div className="t-body">{t.description || "—"}</div></SectionCard></div></Page>;
}
export function TaskForm({ p, edit }: { p?: any; edit?: boolean }) {
  const { tasks, setTasks, contacts, accounts, deals, back, say } = useApp(); const src = edit ? tasks.find(x => x.id === p) : undefined; const pre = !edit && p && typeof p === "object" ? p : {};
  const [s, setS] = useState({ type: src?.type ?? "Task", subject: src?.subject ?? "", due: src?.due ?? "", status: src?.status ?? "Todo", priority: src?.priority ?? "Medium", contact: src?.contact ?? pre.contact ?? "", relatedTo: src?.relatedTo ?? pre.relatedTo ?? "", owner: src?.owner ?? "PM SDL", reminder: src?.reminder ?? "", description: src?.description ?? "" });
  const [tried, setTried] = useState(false); const set = (k: string) => (v: string) => setS(x => ({ ...x, [k]: v }));
  const save = () => { setTried(true); if (!s.subject || !s.due) return say("Please fix the highlighted fields", "error");
    if (edit && src) setTasks(a => a.map(x => x.id === src.id ? { ...x, ...s } : x)); else setTasks(a => [{ id: Math.max(...a.map(x => x.id)) + 1, ...s }, ...a]);
    say(edit ? "Task updated" : "Task created"); back(); };
  return <Page><AppBar title={edit ? "Edit task" : "New task"} actions={<button className="btn ghost sm" onClick={save}>Save</button>} /><div className="scroll" style={{ paddingBottom: 100 }}>
    <Select label="Type" v={s.type} set={set("type")} options={TASK_TYPES} req /><Text label="Subject" v={s.subject} set={set("subject")} req error={tried && !s.subject ? "Subject is required" : ""} /><DateField label="Due date" v={s.due} set={set("due")} req error={tried && !s.due ? "Due date is required" : ""} />
    <Select label="Status" v={s.status} set={set("status")} options={TASK_STATUSES} /><Select label="Priority" v={s.priority} set={set("priority")} options={PRIORITIES} />
    <Select label="Contact" v={s.contact} set={set("contact")} options={contacts.map(c => `${c.first} ${c.last}`)} /><Select label="Related to" v={s.relatedTo} set={set("relatedTo")} options={[...accounts.map(a => `${a.name} - Account`), ...deals.slice(0, 6).map(d => `${d.name} - Deal`)]} />
    <Select label="Task owner" v={s.owner} set={set("owner")} options={OWNERS} /><DateField label="Reminder" v={s.reminder} set={set("reminder")} /><Text label="Description" v={s.description} set={set("description")} area />
  </div><div style={{ display: "flex", gap: 12, padding: "12px 16px 24px", background: "var(--card)", borderTop: "1px solid var(--border)" }}><button className="btn outline grow" onClick={back}>Cancel</button><button className="btn primary grow" onClick={save}>{edit ? "Save changes" : "Create task"}</button></div></Page>;
}
export const TaskEdit = ({ p }: { p: number }) => <TaskForm p={p} edit />;
