{
const $ = id => document.getElementById(id);
const game = CASE, { witnessPrompt, scoreVerdict, MAX_QUESTION } = ENGINE;
const KEY = `what-broke:${game.id}`;
const starters = ["Where were you at 15:42?", "Did you notice anything odd today?", "Who do you think is to blame?"];

const fresh = () => ({ who: game.witnesses[0].id, log: [], draft: "", ruled: [], theory: "", liars: [], verdict: null });
let state = fresh(), sample = null, samplePending = true, busy = null, message = "";

const left = () => game.questions - state.log.length;
const witness = id => game.witnesses.find(w => w.id === id);
const talk = id => state.log.filter(t => t.who === id);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };

function drawPips() {
  const n = left();
  $("pips").replaceChildren(...Array.from({ length: game.questions }, (_, i) => el("i", null, i < n ? "" : "used")), el("span", `${n} question${n === 1 ? "" : "s"} left`));
}

function drawRoom() {
  const w = witness(state.who), over = !!state.verdict;
  for (const b of $("cast").children) b.setAttribute("aria-pressed", b.dataset.id === state.who);
  const lines = [el("p", w.opening)];
  for (const t of talk(w.id)) lines.push(el("p", t.q, "me"), el("p", t.a));
  if (busy?.who === w.id) lines.push(el("p", busy.q, "me"), el("p", busy.text || `${w.name.split(" ")[0]} is thinking…`));
  $("log").replaceChildren(...lines);
  $("log").scrollTop = $("log").scrollHeight;

  const closed = over || left() <= 0;
  $("form").hidden = closed;
  $("chips").hidden = closed || talk(w.id).length > 0;
  $("question").placeholder = `Ask ${w.name.split(" ")[0]} one thing`;
  $("askBtn").disabled = !!busy || !sample;
  $("note").className = message ? "note bad" : "note";
  $("note").textContent = message
    || (over ? "The case is closed. You can still read every interview."
    : closed ? "You are out of questions. Give your verdict below."
    : sample ? "Each question goes to Claude through your own account. Witnesses can't hear each other's interviews."
    : samplePending ? "Bringing the witnesses in…"
    : "The witnesses aren't available here. Open this page on claude.ai while signed in, then reload.");
}

function drawVerdict() {
  $("verdict").hidden = !!state.verdict;
  for (const row of $("theories").children) {
    const id = row.dataset.id, out = state.ruled.includes(id);
    row.classList.toggle("out", out);
    row.querySelector("input").checked = state.theory === id;
    row.querySelector("button").textContent = out ? "Bring back" : "Rule out";
  }
  for (const box of $("liars").querySelectorAll("input")) {
    box.checked = state.liars.includes(box.value);
    box.disabled = !box.checked && state.liars.length >= game.liarCount;
  }
  $("closeBtn").disabled = !!busy || !state.theory || state.liars.length !== game.liarCount;
}

function drawEnd() {
  $("end").hidden = !state.verdict;
  if (!state.verdict) return;
  const theory = game.theories.find(t => t.id === state.verdict.theory);
  const s = scoreVerdict(game, state.verdict, left());
  $("endTitle").textContent = s.correct ? "Case solved" : "Wrong cause";
  $("endWhy").textContent = `Your verdict: ${theory.label.toLowerCase()}. ${theory.why}`;
  $("endTruth").textContent = game.solution;
  $("endTrail").replaceChildren(...game.trail.map(t => el("li", t)));
  $("endScore").textContent = s.total;
  $("endParts").replaceChildren(...[["Cause", s.cause], [`Liars found: ${s.liars} of ${game.liarCount}`, s.liarPoints], [s.correct ? `Unused questions: ${left()}` : "Unused questions (only count if solved)", s.thrift]]
    .flatMap(([k, v]) => [el("dt", k), el("dd", v)]));
  $("endCast").replaceChildren(...game.witnesses.map(w => el("li", `${w.name}: ${w.reveal}`)));
}

function draw() { drawPips(); drawRoom(); drawVerdict(); drawEnd(); save(); }

async function ask(q) {
  q = q.trim();
  if (!q || busy || !sample || left() <= 0 || state.verdict) return;
  const w = witness(state.who), turn = busy = { who: w.id, q, text: "" };
  message = ""; state.draft = ""; $("question").value = "";
  draw();
  try {
    const r = await sample(witnessPrompt(game, w, talk(w.id), q), {
      cache: false, modelTier: "default",
      onText: ({ text }) => { if (busy === turn) { turn.text = text; drawRoom(); } },
    });
    if (busy !== turn) return;
    const a = r.text.trim();
    if (!a) throw new Error("empty answer");
    state.log.push({ who: w.id, q, a });
  } catch (e) {
    if (busy !== turn) return;
    message = (e?.code === "rate_limited" ? "Claude is busy or you've reached a usage limit. Wait a little, then ask again."
      : e?.code === "not_granted" ? "The page needs your permission to ask Claude. Reload and allow it to play."
      : "The witness didn't answer. Try again.") + " That question wasn't counted.";
    if (!state.draft) { state.draft = q; $("question").value = q; }
  }
  busy = null;
  draw();
}

function report() {
  const s = scoreVerdict(game, state.verdict, left());
  return [`What broke? ${game.title}`, `Score: ${s.total}/100`, `Verdict: ${game.theories.find(t => t.id === state.verdict.theory).label}`,
    `Accused of lying: ${state.verdict.liars.map(id => witness(id).name).join(", ")}`, `Questions used: ${state.log.length}/${game.questions}`, "",
    ...state.log.map((t, i) => `${i + 1}. To ${witness(t.who).name}: ${t.q}\n   ${t.a}`)].join("\n");
}

function replay() {
  const svg = $("scene").firstElementChild;
  svg.classList.remove("replay"); svg.getBoundingClientRect(); svg.classList.add("replay");
  $("scene").scrollIntoView({ block: "start" });
}

function build() {
  $("scene").innerHTML = ART.scene;
  $("intro").textContent = game.intro;
  $("clues").replaceChildren(...game.clues.map(c => { const li = el("li"); li.append(el("b", c.title), c.text); return li; }));
  $("cast").replaceChildren(...game.witnesses.map(w => {
    const b = el("button"); b.type = "button"; b.dataset.id = w.id; b.innerHTML = ART.portraits[w.id];
    const s = el("span"); s.append(el("b", w.name), w.role); b.append(s);
    b.onclick = () => { state.who = w.id; message = ""; draw(); };
    return b;
  }));
  $("chips").replaceChildren(...starters.map(q => { const b = el("button", q); b.type = "button"; b.onclick = () => { $("question").value = state.draft = q; $("question").focus(); save(); }; return b; }));
  $("theories").replaceChildren(...game.theories.map(t => {
    const row = el("div", null, "row"), label = el("label"), radio = el("input"), out = el("button");
    row.dataset.id = t.id; radio.type = "radio"; radio.name = "theory"; radio.id = `theory-${t.id}`; out.type = "button";
    radio.onchange = () => { state.theory = t.id; state.ruled = state.ruled.filter(x => x !== t.id); draw(); };
    out.onclick = () => {
      if (state.ruled.includes(t.id)) state.ruled = state.ruled.filter(x => x !== t.id);
      else { state.ruled.push(t.id); if (state.theory === t.id) state.theory = ""; }
      draw();
    };
    label.append(radio, t.label); row.append(label, out); return row;
  }));
  $("liars").replaceChildren(...game.witnesses.map(w => {
    const label = el("label", null, "liar"), box = el("input"); box.type = "checkbox"; box.value = w.id; box.id = `liar-${w.id}`;
    box.onchange = () => { state.liars = box.checked ? [...state.liars, w.id] : state.liars.filter(x => x !== w.id); draw(); };
    label.append(box, w.name); return label;
  }));
  const field = $("question");
  field.maxLength = MAX_QUESTION;
  field.oninput = () => { state.draft = field.value; save(); };
  field.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(field.value); } };
  $("form").onsubmit = e => { e.preventDefault(); ask(field.value); };
  $("accuse").onsubmit = e => {
    e.preventDefault();
    if ($("closeBtn").disabled) return;
    state.verdict = { theory: state.theory, liars: [...state.liars] }; message = "";
    draw(); $("end").focus({ preventScroll: true }); replay();
  };
  $("replay").onclick = replay;
  $("again").onclick = () => { state = fresh(); busy = null; message = ""; field.value = ""; $("copyNote").textContent = ""; $("scene").firstElementChild.classList.remove("replay"); draw(); scrollTo(0, 0); };
  $("copy").onclick = async () => {
    try { await navigator.clipboard.writeText(report()); $("copyNote").textContent = "Copied."; }
    catch { $("copyNote").textContent = "Your browser blocked copying."; }
  };
}

function start(kept) {
  let old = kept?.log ? kept : null;
  if (!old) try { old = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (old?.log) state = { ...fresh(), ...old };
  build();
  $("question").value = state.draft;
  draw();
  const ready = s => { sample = s; samplePending = false; drawRoom(); };
  if (window.claude?.use) window.claude.use("sample").then(ready, () => ready(null)); else ready(null);
}

const hot = window.claude?.hot;
hot?.snapshot?.(() => state);
if (hot?.ready) hot.ready(start); else start(hot?.data);
}
