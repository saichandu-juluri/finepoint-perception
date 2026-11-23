"use client";
// New project: the folder path, checked by the server as it is typed, a browser of its subfolders, one card per camera
// subfolder (a picture, its files and length) where the person picks the number on each camera, the board, and Create.
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { NUMBERS, numberFromFolder } from "@/lib/cameraNumber";
import { fileName, fmtBytes, pathParts, plural, windowsPath } from "@/lib/format";
import { fmtClock } from "@/lib/srt";
import type { Browse } from "@/server/newproject";
import { Icon } from "./Icon";

export function NewProject({ root, home }: { root: string; home: string }) {
  const [typed, setTyped] = useState(home);
  const [b, setB] = useState<Browse | null>(null);
  const [nums, setNums] = useState<Record<string, string>>({});
  const [use, setUse] = useState<Record<string, boolean>>({});
  const [name, setName] = useState("");
  const [board, setBoard] = useState({ columns: 5, rows: 7, square_mm: 20, marker_mm: 14 });
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const ctl = new AbortController();
    const id = setTimeout(() => {
      fetch(`/api/folders?path=${encodeURIComponent(typed)}`, { cache: "no-store", signal: ctl.signal }).then(r => r.json()).then((x: Partial<Browse>) => {
        // an error answer (such as ffprobe missing) shows as the folder's note instead of breaking the page
        const j: Browse = Array.isArray(x?.cameras) ? x as Browse
          : { path: typed, ok: false, error: x?.error ?? "This folder cannot be read.", parent: null, dirs: [], drives: [], cameras: [] };
        setB(j);
        setNums(Object.fromEntries(j.cameras.map(c => [c.folder, String(numberFromFolder(fileName(c.folder)) ?? "")])));
        setUse(Object.fromEntries(j.cameras.map(c => [c.folder, true])));
        setName(pathParts(j.path).pop() ?? "");
      }).catch(() => {});
    }, 250);
    return () => { clearTimeout(id); ctl.abort(); };
  }, [typed]);

  const chosen = b?.cameras.filter(c => use[c.folder]) ?? [];
  // Every ticked folder needs its camera's number, and no number twice: the number is the camera's name (cam1, cam2 ...).
  const twice = NUMBERS.map(String).filter(n => chosen.filter(c => nums[c.folder] === n).length > 1);
  const why = chosen.some(c => !nums[c.folder]) ? "Pick the number of every camera above."
    : twice.length ? `Number ${twice[0]} is picked for two cameras. Each camera has its own number.` : null;
  const create = async () => {
    setErr(null); setBusy(true);
    const r = await fetch("/api/new", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folder: b!.path, name, board, cameras: chosen.map(c => ({ folder: c.folder, name: `cam${nums[c.folder]}` })) }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    setBusy(false);
    if (!r?.ok) { setErr(j?.error ?? "The server did not answer."); return; }
    router.push(`/jobs/${encodeURIComponent(j.id)}`);
  };
  const num = (k: keyof typeof board) => (
    <label>{{ columns: "Squares across", rows: "Squares down", square_mm: "Square side, mm", marker_mm: "Marker side, mm" }[k]}
      <input type="number" min={k === "columns" || k === "rows" ? 2 : 0.1} step={k === "columns" || k === "rows" ? 1 : 0.1} value={board[k]} data-board={k}
        onChange={e => setBoard(x => ({ ...x, [k]: Number(e.target.value) }))} /></label>
  );

  return (
    <div className="np" data-ready={b ? true : undefined}>
      <section className="card box">
        <h2>1 The folder</h2>
        <div className="np-path">
          <input type="text" value={typed} onChange={e => setTyped(e.target.value)} aria-label="Folder path" spellCheck={false} data-np-path />
          {b?.parent && <button type="button" className="btn secondary" onClick={() => setTyped(b.parent!)} data-np-up><Icon name="arrowL" />Up</button>}
        </div>
        <p className={`note${b && !b.ok ? " bad-note" : ""}`} data-np-check={b ? (b.ok ? "ok" : "bad") : ""}>
          {!b ? "Looking…" : b.ok ? `${plural(b.cameras.length, "camera folder")} found here.` : b.error}
        </p>
        {!!b?.drives?.length && (
          <div className="np-dirs" data-np-drives>
            {b.drives.map(d => <button type="button" key={d.path} className="btn ghost sm" onClick={() => setTyped(d.path)}><Icon name="folder" />{d.name}</button>)}
          </div>
        )}
        {!!b?.dirs.length && (
          <div className="np-dirs" data-np-dirs>
            {b.dirs.map(d => <button type="button" key={d.path} className="btn ghost sm" onClick={() => setTyped(d.path)}><Icon name="folder" />{d.name}</button>)}
          </div>
        )}
      </section>

      {b?.ok && (
        <>
          <section className="card box">
            <h2>2 The cameras</h2>
            <p className="note">Each folder is one camera. Pick the number on that camera. Untick a folder that holds no camera's videos.</p>
            <div className="np-cams" data-np-cams>
              {b.cameras.map(c => (
                <div key={c.folder} className="np-cam" data-np-cam={c.name}>
                  {c.first ? <img src={`/api/picture?file=${encodeURIComponent(c.first)}`} alt={`A picture from ${fileName(c.first)}`} />
                    : <div className="np-noimg">Depth camera recording (.bag): its picture shows once the cameras step has exported it.</div>}
                  <label><span><input type="checkbox" checked={!!use[c.folder]} onChange={e => setUse(u => ({ ...u, [c.folder]: e.target.checked }))} /> Use <span className="mono">{fileName(c.folder)}</span></span></label>
                  <span className="muted" style={{ fontSize: 13.5 }}>{c.kind === "depth" ? "Depth camera" : "Action camera"} · {plural(c.files, c.kind === "depth" ? "recording" : "file")}{c.seconds != null ? ` · ${fmtClock(c.seconds, 0)}` : ""} · {fmtBytes(c.bytes)}</span>
                  <label>Camera number
                    <select className={`select${use[c.folder] && twice.includes(nums[c.folder]) ? " bad" : ""}`} value={nums[c.folder] ?? ""}
                      onChange={e => setNums(n => ({ ...n, [c.folder]: e.target.value }))} data-np-number>
                      <option value="">Pick…</option>
                      {NUMBERS.map(n => <option key={n} value={n}>{n}</option>)}
                    </select></label>
                </div>
              ))}
            </div>
          </section>
          <section className="card box">
            <h2>3 The board</h2>
            <p className="note">The board you showed to the cameras: the scan step looks for a board with these numbers.</p>
            <div className="np-board">{num("columns")}{num("rows")}{num("square_mm")}{num("marker_mm")}</div>
          </section>
          <section className="card box">
            <h2>4 The session</h2>
            <div className="np-board">
              <label>Session name<input type="text" value={name} onChange={e => setName(e.target.value)} style={{ width: 320 }} data-np-session /></label>
              <button type="button" className="btn primary lg" onClick={create} disabled={busy || chosen.length < 2 || !name.trim() || !!why} data-np-create><Icon name="check" />Create the project</button>
            </div>
            {why && <p className="note bad-note" data-np-why>{why}</p>}
            <p className="note">The project file goes to <span className="mono">{[root, name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), "project.toml"].join(windowsPath(root) ? "\\" : "/")}</span>. Create opens the session.</p>
            {err && <p className="note bad-note" data-np-error>{err}</p>}
          </section>
        </>
      )}
    </div>
  );
}
