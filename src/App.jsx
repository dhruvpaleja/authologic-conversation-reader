import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SmoothScroll, Reveal, Arrow, easeOut } from "./motion";
import { ReaderSection, GoLive } from "./Reader";

const word = (w, i) => (
  <motion.span key={i} className="inline-block mr-[0.22em]" initial={{ opacity: 0, y: "0.5em", filter: "blur(10px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: 0.15 + i * 0.08, ease: easeOut }}>{w}</motion.span>
);

/* live element: one conversation moving through its life */
const STEPS = [
  { s: "CREATED", p: null, note: "link sent to the user" },
  { s: "IN_PROGRESS", p: "IN_PROGRESS", note: "user is scanning their ID" },
  { s: "FINISHED", p: "FAILED", code: "SCAN_DOCUMENT_TOO_BLURRY", note: "the client's dashboard shows FINISHED…" },
  { s: "FINISHED", p: "FAILED", code: "SCAN_DOCUMENT_TOO_BLURRY", note: "…but the user was never verified", hot: true },
];
function Life() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % STEPS.length), 1600); return () => clearInterval(t); }, []);
  const st = STEPS[i];
  return (
    <div className="rounded-3xl bg-white/90 backdrop-blur border border-navy/10 shadow-[0_30px_60px_-30px_#01003755] w-full max-w-[420px] p-5">
      <div className="flex justify-between text-[12px] text-ash"><span className="mono">GET /api/conversations/c12c…</span><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-orange animate-pulse" />live</span></div>
      <div className="mt-4 mono text-[13px] leading-relaxed">
        <div>"status": <motion.span key={st.s + i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-semibold">"{st.s}"</motion.span>,</div>
        <div className="pl-4">"identity": {"{"} "status": {st.p ? <motion.span key={"p" + i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={st.p === "FAILED" ? "text-bad font-semibold" : ""}>"{st.p}"</motion.span> : <span className="text-ash">…</span>} {"}"}</div>
        {st.code && <div className="pl-4 text-orange">"errors": ["{st.code}"]</div>}
      </div>
      <div className={`mt-4 text-[14px] rounded-2xl px-3 py-2 transition-colors ${st.hot ? "bg-bad text-white" : "bg-sand"}`}>{st.note}</div>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const ay = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const cy = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const l1 = "FINISHED doesn't mean".split(" ");
  const l2 = "verified.".split(" ");
  return (
    <section ref={ref} className="relative overflow-hidden">
      <motion.div style={{ y: ay }} className="absolute inset-0 aurora opacity-80" aria-hidden />
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-8 pt-14 md:pt-24 pb-20 md:pb-28">
        <p className="mono text-[12px] uppercase tracking-wider text-orange">For the Customer Success Specialist role · a working tool</p>
        <h1 className="kin mt-5 text-[clamp(44px,8.4vw,124px)] max-w-[12ch]">
          {l1.map(word)}<span className="text-orange">{l2.map((w, i) => word(w, i + l1.length))}</span>
        </h1>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] gap-10 md:gap-16 items-end">
          <motion.div initial={{ opacity: 0, y: 14, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: .9, ease: easeOut }}>
            <p className="text-[19px] md:text-[22px] leading-snug text-navy/80 max-w-[38ch]">
              It's the first thing a new client gets wrong, and your docs explain it well. So I built the tool a CS person would want open all day: paste a conversation or a callback, get what happened, the next step, a reply for the client and a safe message for their user.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#reader" className="btn bg-navy text-white">Try the reader <span className="w-7 h-7 rounded-full bg-white text-navy grid place-items-center"><Arrow className="w-3.5 h-3.5" /></span></a>
              <a href="#golive" className="btn bg-white/70 border border-navy/10">Go-live tracker</a>
            </div>
          </motion.div>
          <motion.div style={{ y: cy }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.1 }}><Life /></motion.div>
        </div>
      </div>
    </section>
  );
}

const SHOTS = [["a1.webp", "Authologic's verification flow, light theme"], ["d1.svg", "Conversation status diagram from the docs"], ["a2.webp", "Authologic's verification flow, dark theme"], ["a3.webp", "OmniPanel analytics chart"], ["d2.svg", "Product status diagram from the docs"]];
function Marquee() {
  const row = [...SHOTS, ...SHOTS];
  return (
    <section className="py-14 md:py-20 overflow-hidden bg-sand/60">
      <Reveal className="max-w-[1280px] mx-auto px-5 md:px-8">
        <p className="mono text-[12px] uppercase tracking-wider text-orange">Built on your own material</p>
        <p className="mt-3 text-[18px] md:text-[20px] text-navy/80 max-w-[60ch]">Every status, code and checklist item comes from developer.authologic.com. Nothing invented.</p>
      </Reveal>
      <div className="mt-9 flex gap-5 w-max marq items-center">
        {row.map(([f, alt], i) => <img key={i} src={`./img/${f}`} alt={alt} loading="lazy" className="h-[170px] md:h-[240px] w-auto rounded-2xl bg-white p-3 border border-navy/10" />)}
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="bg-navy text-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
        <Reveal className="lg:col-span-3"><h2 className="kin text-[clamp(32px,4.8vw,60px)] max-w-[20ch]">Three things in your docs that turn into tickets.</h2></Reveal>
        {[
          ["Two statuses, one meaning missed", "The conversation can be FINISHED while identity is FAILED. A client reading only the top field thinks the user passed. The reader always shows both."],
          ["Two codes that must stay private", "FRAUD_SUSPICION and PROVIDER_BLACKLIST must never reach the end user. The reader flags them for the client's risk team and writes a neutral message instead."],
          ["Callbacks that arrive twice", "Events can repeat with the same id, and anything other than a 2xx means retries for days. The reader says so the moment a callback is pasted."],
        ].map(([h, t], i) => (
          <Reveal key={h} delay={i * .08}><div className="border-t border-white/20 pt-5"><h3 className="text-[20px] font-bold tracking-[-0.02em]">{h}</h3><p className="mt-3 text-[16px] text-white/70 leading-relaxed">{t}</p></div></Reveal>
        ))}
      </div>
    </section>
  );
}

const TESTS = ["FINISHED with a FAILED product is not a pass", "a clean conversation says verified", "callbacks are unwrapped and get the 2xx and duplicate notes", "FRAUD_SUSPICION never reaches the end-user message", "internal codes outrank everything else", "a user who didn't share a bank account gets a nudge, not a fix", "JSON inside a log line still parses", "DATA_VALIDATION_ERROR points at the client's own data", "unknown codes are flagged, not guessed", "broken JSON asks for the full body", "every documented code has an action with an end-user line"];
function Tests() {
  return (
    <section className="bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 items-start">
        <Reveal>
          <p className="mono text-[12px] uppercase tracking-wider text-orange">Checked, not guessed</p>
          <h2 className="kin mt-4 text-[clamp(30px,4.2vw,52px)]">All 53 failure codes mapped. 11 tests passing.</h2>
          <p className="mt-6 text-[17px] text-navy/75 max-w-[44ch] leading-relaxed">Each code gets an action: try again, switch method, stop, nudge, manual review, fix your data, or internal only. Codes it doesn't know are flagged, because your docs say the list keeps growing.</p>
        </Reveal>
        <Reveal delay={.1}>
          <div className="rounded-3xl bg-navy text-white p-5 md:p-6"><div className="mono text-[12px] text-white/60">$ npm test</div>
            <ul className="mt-3 space-y-1.5 mono text-[12.5px]">{TESTS.map((t) => <li key={t} className="flex gap-2"><span className="text-[#7ff3ee]">✔</span><span>{t}</span></li>)}</ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const ROLE = [
  ["Clients trust me on calls", "5+ years of client work at Go Shoonya, starting at 15. Over 20,000 consultations came in through word of mouth, so people kept sending friends."],
  ["I read the JSON myself", "5 years building for the web: APIs, the WhatsApp API and NestJS backends. I can sit with a client's developer and find the bug, not just forward the ticket."],
  ["I build for real users", "I built the Jyotish app at Soul Yatri, used by 5,000 astrologers, so I know what a confusing setup step costs."],
  ["Works with Warsaw hours", "I'm in India, a few hours ahead of you, and can join immediately. No sales targets suits me fine: I like fixing things for people."],
];
function Role() {
  return (
    <section id="me" className="bg-cream">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal><p className="mono text-[12px] uppercase tracking-wider text-orange">Why me</p><h2 className="kin mt-4 text-[clamp(32px,5vw,64px)] max-w-[16ch]">Half people person, half engineer.</h2></Reveal>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {ROLE.map(([h, t], i) => (
            <Reveal key={h} delay={i * .05}><div className="rounded-3xl bg-white border border-navy/10 p-6 md:p-8 h-full"><h3 className="text-[20px] font-bold tracking-[-0.02em]">{h}</h3><p className="mt-2 text-[16px] text-navy/75 leading-relaxed">{t}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 aurora opacity-30" aria-hidden />
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <h2 className="kin text-[clamp(40px,7vw,96px)] max-w-[13ch]">Send me your next go-live.</h2>
          <p className="mt-6 text-[18px] text-white/75 max-w-[50ch]">I'm Dhruv Paleja, 20, from Mumbai. I can join immediately.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:chindhru@gmail.com?subject=Authologic%20Customer%20Success%20Specialist" className="btn bg-white text-navy">chindhru@gmail.com <Arrow className="w-4 h-4" /></a>
            <a href="https://github.com/dhruvpaleja/authologic-conversation-reader" className="btn border border-white/40">The code</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <div className="bg-peach text-orange text-[13px] text-center px-4 py-2.5">Not Authologic's website. A job sample by <b>Dhruv Paleja</b> for the Customer Success Specialist role.</div>
      <div className="sticky top-0 z-30 bg-cream/85 backdrop-blur border-b border-navy/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-14 flex items-center justify-between">
          <span className="font-bold tracking-[-0.02em] text-[17px]">Conversation reader <span className="hidden sm:inline font-normal text-ash">· for Authologic</span></span>
          <nav className="flex items-center gap-5 text-[14px]">
            <a href="#reader" className="hidden sm:inline text-ash hover:text-navy">Reader</a>
            <a href="#golive" className="hidden sm:inline text-ash hover:text-navy">Go-live</a>
            <a href="#me" className="btn !py-2 whitespace-nowrap bg-navy text-white">About me</a>
          </nav>
        </div>
      </div>
      <main>
        <Hero />
        <Marquee />
        <ReaderSection />
        <Why />
        <GoLive />
        <Tests />
        <Role />
        <Final />
      </main>
      <footer className="max-w-[1280px] mx-auto px-5 md:px-8 py-8 text-[13px] text-ash">Made by Dhruv Paleja as a job sample. Not affiliated with Authologic. Images and diagrams are from authologic.com and its developer docs. Sample tickets are made up.</footer>
    </>
  );
}
