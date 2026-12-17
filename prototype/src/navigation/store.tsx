import { createContext, useContext, useState, useCallback, useRef, ReactNode } from "react";
import * as D from "../mock-data/data";

export type Route = { id: string; p?: any };
type Toast = { msg: string; kind: "ok" | "error" } | null;

interface Store {
  stack: Route[]; cur: Route; go: (id: string, p?: any) => void; back: () => void; root: (id: string, p?: any) => void; replace: (id: string, p?: any) => void;
  overlay: ReactNode | null; open: (n: ReactNode) => void; close: () => void;
  toast: Toast; say: (msg: string, kind?: "ok" | "error") => void;
  mode: "light" | "dark"; setMode: (m: "light" | "dark") => void; theme: string; setTheme: (t: string) => void;
  leads: D.Lead[]; setLeads: (f: (l: D.Lead[]) => D.Lead[]) => void;
  deals: D.Deal[]; setDeals: (f: (l: D.Deal[]) => D.Deal[]) => void;
  contacts: D.Contact[]; setContacts: (f: (l: D.Contact[]) => D.Contact[]) => void;
  accounts: D.Account[]; setAccounts: (f: (l: D.Account[]) => D.Account[]) => void;
  tasks: D.Task[]; setTasks: (f: (l: D.Task[]) => D.Task[]) => void;
  reports: D.Report[]; setReports: (f: (l: D.Report[]) => D.Report[]) => void;
  notes: Record<string, typeof D.NOTES>; addNote: (key: string, text: string) => void;
  unread: number; markAllRead: () => void;
  forceState: "" | "loading" | "error" | "empty"; setForceState: (s: "" | "loading" | "error" | "empty") => void;
}
const Ctx = createContext<Store>(null as any);
export const useApp = () => useContext(Ctx);

export function Provider({ children, start }: { children: ReactNode; start?: Route }) {
  const [stack, setStack] = useState<Route[]>([start ?? { id: "AU-01" }]);
  const [overlay, setOverlay] = useState<ReactNode | null>(null);
  const [toast, setToast] = useState<Toast>(null);
  const tt = useRef<number>(0);
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [theme, setThemeId] = useState("evoq");
  const [leads, sl] = useState(D.LEADS); const [deals, sd] = useState(D.DEALS); const [contacts, sc] = useState(D.CONTACTS);
  const [accounts, sa] = useState(D.ACCOUNTS); const [tasks, st] = useState(D.TASKS); const [reports, sr] = useState(D.REPORTS);
  const [notes, setNotes] = useState<Record<string, typeof D.NOTES>>({ "lead:1": D.NOTES, "deal:2": D.NOTES.slice(0, 1) });
  const [unread, setUnread] = useState(3);
  const [forceState, setForceState] = useState<"" | "loading" | "error" | "empty">("");

  const go = useCallback((id: string, p?: any) => { setOverlay(null); setForceState(""); setStack(s => [...s, { id, p }]); }, []);
  const back = useCallback(() => { setOverlay(null); setForceState(""); setStack(s => (s.length > 1 ? s.slice(0, -1) : s)); }, []);
  const root = useCallback((id: string, p?: any) => { setOverlay(null); setForceState(""); setStack([{ id, p }]); }, []);
  const replace = useCallback((id: string, p?: any) => { setOverlay(null); setStack(s => [...s.slice(0, -1), { id, p }]); }, []);
  const say = useCallback((msg: string, kind: "ok" | "error" = "ok") => { setToast({ msg, kind }); clearTimeout(tt.current); tt.current = window.setTimeout(() => setToast(null), 2600); }, []);
  const setTheme = (t: string) => {
    setThemeId(t); const th = D.THEMES.find(x => x.id === t)!; const r = document.documentElement.style;
    r.setProperty("--brand", th.primary); r.setProperty("--brand-500", th.accent);
    r.setProperty("--brand-soft", `color-mix(in srgb, ${th.primary} 8%, white)`);
  };
  const value: Store = {
    stack, cur: stack[stack.length - 1], go, back, root, replace, overlay, open: setOverlay, close: () => setOverlay(null), toast, say,
    mode, setMode, theme, setTheme, leads, setLeads: f => sl(f), deals, setDeals: f => sd(f), contacts, setContacts: f => sc(f), accounts, setAccounts: f => sa(f),
    tasks, setTasks: f => st(f), reports, setReports: f => sr(f),
    notes, addNote: (key, text) => setNotes(n => ({ ...n, [key]: [{ id: Date.now(), text, by: "PM SDL", time: "Just now" }, ...(n[key] ?? [])] })),
    unread, markAllRead: () => setUnread(0), forceState, setForceState,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
