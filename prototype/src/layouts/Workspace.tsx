import { useState } from "react";
import { Provider, useApp } from "../navigation/store";
import { SCREENS, byId } from "../screens";
import { Toast } from "../components/ui";

const DEVICES = [
  { k: "iphone", l: "iPhone 15", w: 393, h: 852, os: "ios" }, { k: "se", l: "iPhone SE (small)", w: 375, h: 667, os: "ios" },
  { k: "max", l: "iPhone Pro Max (large)", w: 430, h: 932, os: "ios" }, { k: "pixel", l: "Pixel 8 (Android)", w: 412, h: 915, os: "android" },
  { k: "small", l: "Android small", w: 360, h: 740, os: "android" }, { k: "fluid", l: "Responsive", w: 0, h: 0, os: "ios" },
];
function Phone({ dev }: { dev: typeof DEVICES[0] }) {
  const { cur, mode, overlay } = useApp(); const def = byId[cur.id]; const fluid = dev.k === "fluid" || location.search.includes("bare");
  const bare = cur.id === "AU-01";
  return <div className={`device ${dev.os} ${fluid ? "fluid" : ""}`} style={fluid ? {} : { width: dev.w + 20, height: dev.h + 20, zoom: Math.min(1, (window.innerHeight - 110) / (dev.h + 20)) }} data-mode={mode}>
    <div className="screen" data-mode={mode}>
      <div className="island" />
      <div className="statusbar" style={bare ? { color: "#fff" } : undefined}><span>9:41</span><span>{dev.os === "ios" ? "􀙇" : "▲"} ●●●</span></div>
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", position: "relative" }}>{def ? def.el(cur.p) : <div className="empty">Unknown screen {cur.id}</div>}{overlay}<Toast /></div>
      <div className="homebar" />
    </div></div>;
}
function Inner() {
  const { cur, root, go, forceState, setForceState, mode, setMode, stack } = useApp(); const [dev, setDev] = useState(DEVICES[0]);
  const groups = [...new Set(SCREENS.map(s => s.group))];
  return <div className="ws">
    <div className="ws-side"><b style={{ fontSize: 14, color: "#0C2472" }}>EVOQ CRM · Mobile prototype</b><p className="ws-note">Design-validation artifact. Local mock data only — not the production app.</p>
      {groups.map(g => <div key={g}><h4>{g}</h4>{SCREENS.filter(s => s.group === g).map(s => <button key={s.id} className={`sc ${cur.id === s.id ? "on" : ""}`} onClick={() => root(s.id, s.demo)}><b>{s.id}</b>{s.name}</button>)}</div>)}</div>
    <div className="ws-stage"><div className="ws-bar">{DEVICES.map(d => <button key={d.k} className={dev.k === d.k ? "on" : ""} onClick={() => setDev(d)}>{d.l}</button>)}</div>
      <Phone dev={dev} /><div className="ws-note">{cur.id} · {byId[cur.id]?.name} · stack depth {stack.length}</div></div>
    <div className="ws-right"><h4>Preview controls</h4>
      <p>Theme</p><div className="ws-bar" style={{ justifyContent: "flex-start", marginBottom: 10 }}>{(["light", "dark"] as const).map(m => <button key={m} className={mode === m ? "on" : ""} onClick={() => setMode(m)}>{m}</button>)}</div>
      <p>Screen state (lists, dashboard, notifications)</p><div className="ws-bar" style={{ justifyContent: "flex-start", marginBottom: 10 }}>{(["", "loading", "error", "empty"] as const).map(s => <button key={s} className={forceState === s ? "on" : ""} onClick={() => setForceState(s)}>{s || "default"}</button>)}</div>
      <h4>Workflows to try</h4><p><b>Lead → Deal:</b> Leads › open lead › Convert to deal › Deals.</p><p><b>Pipeline:</b> Deals › open deal › Advance stage / Move stage.</p><p><b>Follow-up:</b> Tasks › New task, or Lead › Tasks › Add.</p><p><b>Status:</b> Lead › thumbs-up (Qualified) or Change status.</p><p>Append <code>?bare</code> to the URL for a chrome-free phone view.</p></div></div>;
}
export default function Workspace() { const bare = location.search.includes("bare"); const start = new URLSearchParams(location.search).get("s"); return <div className={bare ? "bare" : ""} style={{ height: "100%" }}><Provider start={start ? { id: start, p: byId[start]?.demo } : undefined}><Inner /></Provider></div>; }
