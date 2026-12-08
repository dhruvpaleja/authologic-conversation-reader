import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { read, clientReply } from "../reader/read.js";
import { SAMPLES } from "../reader/samples.js";
import { ACTIONS, GO_LIVE } from "../reader/codes.js";
import { Reveal } from "./motion";

const TONE = { ok: "text-ok", warn: "text-warn", bad: "text-bad", wait: "text-ash" };
const ACT = { retry: "bg-peach text-orange", switch: "bg-sand text-navy", stop: "bg-navy text-white", user: "bg-sand text-ash", review: "bg-[#e8e6ff] text-navy", fix: "bg-[#fff3a8] text-navy", internal: "bg-bad text-white", unknown: "bg-sand text-ash" };

function Copy({ text }) {
  const [ok, setOk] = useState(false);
  return <button onClick={() => { navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1300); }} className="text-[12px] font-semibold rounded-full px-3 py-1 bg-navy text-white hover:bg-navy2">{ok ? "Copied" : "Copy"}</button>;
}

export function ReaderSection() {
  const [pick, setPick] = useState(SAMPLES[0].id);
  const [text, setText] = useState(SAMPLES[0].text);
  const s = SAMPLES.find((x) => x.id === pick);
  const r = useMemo(() => read(text), [text]);
  const name = s ? s.client.split(" ")[0] : "there";
  const mail = clientReply(r, name);
  const choose = (x) => {
    setPick(x.id); setText(x.text);
    if (window.innerWidth < 1024) setTimeout(() => {
      const el = document.getElementById("json");
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20 }); else el?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };
  return (
    <section id="reader" className="bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <p className="mono text-[12px] uppercase tracking-wider text-orange">The reader · try it</p>
          <h2 className="kin mt-4 text-[clamp(34px,5.2vw,68px)] max-w-[18ch]">A client pastes a conversation. You answer in a minute.</h2>
        </Reveal>
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 md:mx-0 md:px-0">
          {SAMPLES.map((x) => (
            <button key={x.id} onClick={() => choose(x)} className={`shrink-0 text-left rounded-2xl px-4 py-3 border transition-colors ${pick === x.id ? "bg-navy text-white border-navy" : "bg-cream border-navy/10 hover:border-navy/40"}`}>
              <div className={`text-[12px] ${pick === x.id ? "text-white/70" : "text-ash"}`}>{x.client}</div>
              <div className="text-[14px] font-semibold max-w-[220px]">{x.subject}</div>
            </button>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6">
          <div id="json" className="rounded-3xl bg-navy text-white overflow-hidden flex flex-col scroll-mt-4">
            <div className="flex justify-between px-5 py-3 text-[12px] text-white/60 border-b border-white/10"><span className="mono">conversation.json</span><span>edit or paste your own</span></div>
            <textarea value={text} onChange={(e) => { setText(e.target.value); setPick("own"); }} spellCheck={false}
              className="mono text-[12.5px] leading-relaxed p-5 bg-transparent text-[#e7e5ff] min-h-[360px] flex-1 outline-none resize-y" />
          </div>
          <div className="rounded-3xl border border-navy/10 bg-cream p-5 md:p-7">
            <AnimatePresence mode="wait">
              <motion.div key={pick + text.length} initial={{ opacity: 0, y: 8, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: .35 }}>
                {!r.ok ? <p className="text-[16px] text-bad">{r.problem}</p> : (
                  <>
                    {r.lifecycle && (
                      <div>
                        <div className="text-[12px] uppercase tracking-wider text-ash">Conversation</div>
                        <div className="mt-1 flex flex-wrap items-baseline gap-x-3"><span className="mono text-[18px] font-semibold">{r.lifecycle.status}</span><span className="text-[15px] text-navy/80">{r.lifecycle.text}</span></div>
                      </div>
                    )}
                    <div className="mt-5 space-y-4">
                      {r.products.map((p) => (
                        <div key={p.name} className="rounded-2xl bg-white border border-navy/10 p-4">
                          <div className="flex flex-wrap items-baseline gap-x-3"><span className="mono text-[13px] text-ash">{p.name}</span><span className={`mono font-semibold ${TONE[p.meaning?.tone] || ""}`}>{p.status}</span><span className="text-[14px] text-navy/80">{p.meaning?.label}</span></div>
                          {p.reasons.map((x) => (
                            <div key={x.code} className="mt-3 flex flex-wrap items-start gap-2">
                              <span className={`mono text-[11px] rounded-md px-2 py-1 ${ACT[x.action]}`}>{x.code}</span>
                              <span className="text-[14px] text-navy/85 flex-1 min-w-[180px]">{x.text} <span className="text-ash">→ {ACTIONS[x.action]?.label || "check the docs"}</span></span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 rounded-2xl bg-navy text-white p-4"><div className="text-[12px] uppercase tracking-wider text-white/60">Next step</div><p className="mt-1 text-[16px] font-semibold">{r.next}</p></div>
                    {r.internal.length > 0 && <p className="mt-3 text-[14px] text-bad">Internal only: {r.internal.map((x) => x.code).join(", ")}. The docs say never to show this to the user, so it's left out of the user message.</p>}
                    {r.notes.map((n) => <p key={n} className="mt-2 text-[13px] text-ash">{n}</p>)}
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-navy/10 bg-white p-5 md:p-6">
            <div className="flex justify-between items-center"><span className="text-[12px] uppercase tracking-wider text-ash">Reply to the client's team</span><Copy text={mail} /></div>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-navy/85 max-h-[320px] overflow-auto">{mail}</pre>
          </div>
          <div className="rounded-3xl bg-peach p-5 md:p-6">
            <div className="flex justify-between items-center"><span className="text-[12px] uppercase tracking-wider text-orange">Message for their end user</span>{r.userMessage && <Copy text={r.userMessage} />}</div>
            <p className="mt-3 text-[20px] md:text-[24px] leading-snug font-semibold tracking-[-0.02em]">{r.ok && r.userMessage ? `"${r.userMessage}"` : "No message needed for this one."}</p>
            <p className="mt-4 text-[13px] text-navy/70">Written so it never mentions fraud or blocklists, even when the codes do.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const KEY = "auth-golive-v1";
export function GoLive() {
  const [done, setDone] = useState({});
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(KEY)) || {}); } catch {} }, []);
  const toggle = (id) => { const n = { ...done, [id]: !done[id] }; setDone(n); localStorage.setItem(KEY, JSON.stringify(n)); };
  const count = GO_LIVE.filter((g) => done[g.id]).length;
  return (
    <section id="golive" className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 items-start">
      <Reveal>
        <p className="mono text-[12px] uppercase tracking-wider text-orange">The project manager half</p>
        <h2 className="kin mt-4 text-[clamp(32px,4.6vw,58px)]">From sandbox to go-live, one list per client.</h2>
        <p className="mt-6 text-[17px] text-navy/75 max-w-[44ch] leading-relaxed">Your Going Live page lists three swaps. The other items are the things that usually bite after launch, all from your docs: product status, callbacks, signatures, internal-only codes.</p>
        <div className="mt-8">
          <div className="flex justify-between text-[14px]"><span className="font-semibold">Ready for production</span><span className="mono">{count}/{GO_LIVE.length}</span></div>
          <div className="mt-2 h-2 rounded-full bg-sand overflow-hidden"><motion.div className="h-full bg-orange" animate={{ width: `${(count / GO_LIVE.length) * 100}%` }} transition={{ duration: .5 }} /></div>
          <p className="mt-2 text-[12px] text-ash">Ticks are saved in this browser.</p>
        </div>
      </Reveal>
      <Reveal delay={.1}>
        <ul className="rounded-3xl bg-white border border-navy/10 divide-y divide-navy/10 overflow-hidden">
          {GO_LIVE.map((g) => (
            <li key={g.id}>
              <label className="flex gap-4 items-start px-5 py-4 cursor-pointer hover:bg-cream">
                <input type="checkbox" checked={!!done[g.id]} onChange={() => toggle(g.id)} className="mt-1 w-5 h-5 accent-[#db4600]" />
                <span className={`flex-1 text-[15px] ${done[g.id] ? "line-through text-ash" : ""}`}>{g.text}</span>
                <a href={g.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-[12px] text-orange underline underline-offset-2 shrink-0">docs</a>
              </label>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
