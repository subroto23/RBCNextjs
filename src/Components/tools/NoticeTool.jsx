"use client";
import { useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import isAdmin from "@/middleware/isAdmin";
import { AuthContext } from "../AuthProvider/AuthProvider";
import RichTextEditor from "../RichTextEditor/RichTextEditor";
import SafeHtml from "../SafeHtml/SafeHtml";
import PageHeader from "../ui/PageHeader";
import Icon from "../Icon/Icon";
import { notifyError, notifySuccess } from "../ui/feedback";
import { bn, bnLongDate, downloadBlob, htmlText, nodeToPng, printNode, saveDocument, shareBlob, todayIso } from "./toolkit";

/* The club letter pad (merged from the "rbcnotice" and "Subroto-Notice" tools). */

const SIGNERS = [
  { id: "monoj", name: "মনোজ দাস", role: "সাধারণ-সম্পাদক", img: "/tools/sig-monoj.png" },
  { id: "chandon", name: "চন্দন দাস", role: "সভাপতি", img: "/tools/sig-chandon.png" },
  { id: "subroto", name: "সুব্রত দাস", role: "প্রচার-সম্পাদক", img: "/tools/sig-subroto.png" },
  { id: "custom", name: "", role: "", img: null },
];

const TEMPLATES = {
  notice: {
    label: "নোটিশ",
    signers: ["monoj", "chandon"],
    html: `<h1 style="text-align:center"><u>নোটিশ</u></h1><p><b>বিষয়ঃ</b> এখানে নোটিশের বিষয় লিখুন।</p><p style="text-align:justify">এতদ্বারা রূপসী বাংলা ক্লাবের সকল সদস্যের অবগতির জন্য জানানো যাচ্ছে যে, এখানে নোটিশের বিস্তারিত লিখুন।</p><p style="text-align:justify">উক্ত বিষয়ে সকলের সহযোগিতা একান্ত কাম্য।</p>`,
  },
  condolence: {
    label: "শোকবার্তা",
    signers: ["monoj", "chandon"],
    html: `<h1 style="text-align:center"><u>শোকবার্তা</u></h1><p style="text-align:justify">রূপসী বাংলা ক্লাবের পক্ষ থেকে গভীর দুঃখের সাথে জানানো যাচ্ছে যে, <b>[নাম]</b> গত <b>[তারিখ]</b> পরলোকগমন করেছেন।</p><p style="text-align:justify">আমরা তাঁর বিদেহী আত্মার শান্তি কামনা করছি এবং শোকসন্তপ্ত পরিবারের প্রতি গভীর সমবেদনা জানাচ্ছি।</p>`,
  },
  congrats: {
    label: "অভিনন্দন",
    signers: ["monoj", "chandon"],
    html: `<h1 style="text-align:center"><u>অভিনন্দন</u></h1><p style="text-align:justify"><b>[নাম]</b>-কে <b>[উপলক্ষ]</b> উপলক্ষে রূপসী বাংলা ক্লাবের পক্ষ থেকে আন্তরিক অভিনন্দন ও শুভেচ্ছা।</p><p style="text-align:justify">আমরা তাঁর উত্তরোত্তর সাফল্য ও মঙ্গল কামনা করছি।</p>`,
  },
  blank: { label: "ফাঁকা পাতা", signers: [], html: "<p><br></p>" },
};

const newNumber = () => `আরবিসি১৫/ক/${bn(Math.floor(Math.random() * 1_000_000) + 1)}`;

export const LetterPad = ({ number, date, html, signers, padRef }) => (
  <div ref={padRef} className="pad-page">
    <div className="pad-frame">
      <div className="pad-header">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/Logo.jpg" alt="" />
        <div className="pad-name">
          <div className="bn">রূপসী বাংলা ক্লাব</div>
          <div className="en pad-latin">Rupashi Bangla Club</div>
          <div className="en pad-latin">Estd: 2015</div>
        </div>
        <div className="pad-vl" />
        <div className="pad-address">
          <div>কাদিরদী, বোয়ালমারী, ফরিদপুর</div>
          <div className="pad-latin">Kadirdi, Boalmari, Faridpur</div>
          <div className="pad-latin">rupashi.bangla.club@gmail.com</div>
        </div>
      </div>
      <div className="pad-bar">
        <div>নংঃ {number}</div>
        <div>তারিখঃ {bnLongDate(date)}</div>
      </div>
      <div className="pad-body" data-pad-body>
        <SafeHtml html={html} />
        {signers.length > 0 && (
          <div className="pad-sigs">
            {signers.map((s) => (
              <div key={s.id} className="pad-sig">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="img">{s.img && <img src={s.img} alt="" />}</div>
                <div className="line" />
                <div className="name">{s.name || "নাম"}</div>
                <div className="role">{s.role || "পদবি"}</div>
                <div className="org">রূপসী বাংলা ক্লাব</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="pad-footer">“চলবো মোরা একসাথে, জয় করব মানবতাকে”</div>
    </div>
  </div>
);

/** Scales a fixed-width page down to the available width (height follows the content). */
export const ScaledPage = ({ width, height, children }) => {
  const box = useRef(null);
  const inner = useRef(null);
  const [scale, setScale] = useState(1);
  const [h, setH] = useState(height);
  useLayoutEffect(() => {
    const el = box.current;
    const content = inner.current;
    if (!el || !content) return undefined;
    const update = () => {
      setScale(Math.min(1, el.clientWidth / width));
      setH(content.offsetHeight || height);
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    ro.observe(content);
    update();
    return () => ro.disconnect();
  }, [width, height]);
  return (
    <div ref={box} className="w-full">
      <div style={{ height: h * scale }} className="overflow-hidden">
        <div ref={inner} style={{ width, transform: `scale(${scale})`, transformOrigin: "top left" }} className="shadow-xl">
          {children}
        </div>
      </div>
    </div>
  );
};

const NoticeTool = () => {
  const { user } = useContext(AuthContext);
  const [template, setTemplate] = useState("notice");
  const [html, setHtml] = useState(TEMPLATES.notice.html);
  const [number, setNumber] = useState("");
  const [date, setDate] = useState(todayIso());
  const [chosen, setChosen] = useState(TEMPLATES.notice.signers);
  const [people, setPeople] = useState(() => Object.fromEntries(SIGNERS.map((s) => [s.id, { name: s.name, role: s.role }])));
  const [busy, setBusy] = useState("");
  const [overflow, setOverflow] = useState(false);
  const padRef = useRef(null);

  useEffect(() => setNumber(newNumber()), []);

  const applyTemplate = (key) => {
    if (html && html !== TEMPLATES[template].html && !window.confirm("বর্তমান লেখা মুছে নতুন টেমপ্লেট বসাবেন?")) return;
    setTemplate(key);
    setHtml(TEMPLATES[key].html);
    setChosen(TEMPLATES[key].signers);
  };

  const signers = SIGNERS.filter((s) => chosen.includes(s.id)).map((s) => ({ ...s, ...people[s.id] }));

  // Warn when the text no longer fits on the page.
  const checkOverflow = useCallback(() => {
    const body = padRef.current?.querySelector("[data-pad-body]");
    if (body) setOverflow(body.scrollHeight > body.clientHeight + 2);
  }, []);
  useEffect(() => {
    const t = setTimeout(checkOverflow, 150);
    return () => clearTimeout(t);
  }, [html, chosen, people, checkOverflow]);

  // Record title: the "বিষয়ঃ" line if there is one, otherwise the opening words of the body.
  const plain = htmlText(html, 800);
  const subject = plain.match(/বিষয়\s*[ঃ:]\s*([^।|\n]{3,90})/)?.[1]?.trim();
  const opening = plain.replace(new RegExp(`^${TEMPLATES[template].label}\\s*`), "").split(" ").slice(0, 8).join(" ");
  const title = subject || opening || TEMPLATES[template].label;

  const record = () =>
    saveDocument({
      type: "notice",
      number,
      title: `${TEMPLATES[template].label}: ${title}`,
      summary: htmlText(html, 400),
      html,
      data: { template, date, signers: signers.map(({ name, role }) => ({ name, role })) },
    }).catch(() => notifyError(null, "ছবি তৈরি হয়েছে, কিন্তু সার্ভারে সংরক্ষণ করা যায়নি"));

  const exportImage = async (mode) => {
    if (!padRef.current) return;
    setBusy(mode === "share" ? "শেয়ারের জন্য তৈরি হচ্ছে…" : "ছবি তৈরি হচ্ছে…");
    try {
      const blob = await nodeToPng(padRef.current);
      if (!blob) throw new Error("ছবি তৈরি করা যায়নি");
      const name = `notice-${date}.png`;
      if (mode === "share") {
        const shared = await shareBlob(blob, name, TEMPLATES[template].label);
        if (!shared) downloadBlob(blob, name);
      } else downloadBlob(blob, name);
      await record();
      notifySuccess("নোটিশ তৈরি ও সংরক্ষণ হয়েছে");
      setNumber(newNumber());
    } catch (err) {
      notifyError(err, "ছবি তৈরি করা যায়নি");
    } finally {
      setBusy("");
    }
  };

  const print = async () => {
    printNode(padRef.current);
    await record();
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="নোটিশ ও প্যাড"
        subtitle="ক্লাবের অফিসিয়াল প্যাডে নোটিশ, শোকবার্তা বা অভিনন্দনপত্র তৈরি করুন"
        actions={
          <>
            <button type="button" onClick={print} disabled={Boolean(busy)} className="btn-soft">
              প্রিন্ট / PDF
            </button>
            <button type="button" onClick={() => exportImage("share")} disabled={Boolean(busy)} className="btn-soft">
              <Icon name="link" size={16} /> শেয়ার
            </button>
            <button type="button" onClick={() => exportImage("download")} disabled={Boolean(busy)} className="btn-rbc">
              <Icon name="download" size={16} /> {busy || "ছবি ডাউনলোড"}
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-5">
          <section className="surface-card space-y-4 p-5">
            <h2 className="card-title">প্যাডের তথ্য</h2>
            <div className="field">
              <span className="field-label">টেমপ্লেট</span>
              <div className="flex flex-wrap gap-2">
                {Object.entries(TEMPLATES).map(([key, t]) => (
                  <button key={key} type="button" onClick={() => applyTemplate(key)} className={`chip ${template === key ? "chip-brand" : "chip-muted"} !px-3 !py-1.5`}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="field">
                <span className="field-label">স্মারক নম্বর</span>
                <span className="flex gap-2">
                  <input value={number} onChange={(e) => setNumber(e.target.value)} className="input-rbc" />
                  <button type="button" onClick={() => setNumber(newNumber())} className="btn-icon shrink-0" title="নতুন নম্বর" aria-label="নতুন নম্বর">
                    <Icon name="history" size={16} />
                  </button>
                </span>
              </label>
              <label className="field">
                <span className="field-label">তারিখ</span>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-rbc" />
              </label>
            </div>
          </section>

          <section className="surface-card space-y-3 p-5">
            <h2 className="card-title">লেখা</h2>
            <RichTextEditor value={html} onChange={setHtml} height={360} />
            {overflow && <p className="chip chip-danger !whitespace-normal !py-2">লেখা পাতার বাইরে চলে গেছে — লেখা ছোট করুন বা কিছু অংশ বাদ দিন।</p>}
          </section>

          <section className="surface-card space-y-3 p-5">
            <h2 className="card-title">স্বাক্ষর</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {SIGNERS.map((s) => {
                const on = chosen.includes(s.id);
                return (
                  <div key={s.id} className={`rounded-xl border p-3 transition ${on ? "border-[rgb(var(--brand))] bg-[rgb(var(--brand)/0.05)]" : "border-[rgb(var(--line))]"}`}>
                    <label className="!m-0 flex cursor-pointer items-center gap-2 font-semibold">
                      <input type="checkbox" checked={on} onChange={(e) => setChosen((c) => (e.target.checked ? [...c, s.id] : c.filter((x) => x !== s.id)))} className="h-4 w-4 accent-[rgb(var(--brand))]" />
                      {s.id === "custom" ? "অন্য কেউ" : s.name}
                    </label>
                    {on && (
                      <div className="mt-2 grid gap-2">
                        <input value={people[s.id].name} onChange={(e) => setPeople((p) => ({ ...p, [s.id]: { ...p[s.id], name: e.target.value } }))} className="input-rbc !py-2 text-sm" placeholder="নাম" />
                        <input value={people[s.id].role} onChange={(e) => setPeople((p) => ({ ...p, [s.id]: { ...p[s.id], role: e.target.value } }))} className="input-rbc !py-2 text-sm" placeholder="পদবি" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="min-w-0 xl:sticky xl:top-28 xl:self-start">
          <p className="mb-2 text-sm font-semibold text-muted">প্রিভিউ (A4)</p>
          <ScaledPage width={794} height={1123}>
            <LetterPad padRef={padRef} number={number} date={date} html={html} signers={signers} />
          </ScaledPage>
          <p className="mt-2 text-xs text-muted">তৈরিকারী: {user?.displayName || user?.email} · প্রতিটি ডাউনলোড ও প্রিন্ট সার্ভারে লেখা আকারে সংরক্ষিত হয়।</p>
        </div>
      </div>
    </div>
  );
};

export default isAdmin(NoticeTool);
