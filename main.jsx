import { content, routeArt, writeChapter } from "./chapters";
import {
  Dices,
  Moon,
  Clock,
  CalendarPlus,
  PartyPopper,
  Crown,
  Orbit,
  Compass,
  Leaf,
  PawPrint,
} from "lucide-react";
import React, { useState as state, useEffect as effect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  House,
  BookOpen,
  CalendarDays,
  Bell,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ArrowRight,
  ArrowUp,
  Plus,
  Image as Picture,
  Truck,
  Mail,
  Check,
  X,
  Printer,
  RotateCcw,
  WandSparkles,
  Settings,
  Feather,
  Download,
  Star,
  UserRound,
  BookOpenCheck,
  Send,
  MapPin,
  PenLine,
} from "lucide-react";
import "@fontsource-variable/nunito/index.css";
import "@fontsource-variable/baloo-2/index.css";
import "./style.css";
import {
  worlds,
  names,
  start,
  next,
  family,
  plans,
  steps,
  level,
} from "./stories";
const images = import.meta.glob("./art/*.webp", {
  eager: true,
  import: "default",
});
const art = (k) => images["./art/" + k + ".webp"];
const initial = {
  kids: family,
  plan: "Premium",
  large: false,
  mute: false,
  seen: false,
};
function Logo() {
  return (
    <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
      <path
        fill="#04776d"
        d="M2 16q12 0 22 9v22Q14 40 2 41zm48 0q-12 0-22 9v22q10-7 22-6z"
      />
      <path fill="#40bb9a" d="M8 9q13 2 16 13L8 16zm36 0Q31 11 28 22l16-6z" />
      <path
        fill="#ffa52e"
        d="M26 0Q27 10 36 11Q27 12 26 21Q24 12 16 11Q24 10 26 0"
      />
    </svg>
  );
}
function Mom() {
  return (
    <svg width="43" height="43" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#ffdbab" />
      <path
        fill="#5c3025"
        d="M7 39Q11 32 10 20C10 1 36 0 38 20Q38 32 42 39Q24 50 7 39"
      />
      <path fill="#19887c" d="M9 43Q24 27 39 43Q24 53 9 43" />
      <path
        fill="#ffbb88"
        d="M13 21Q23 19 27 12L35 21Q36 36 24 36Q12 36 13 21"
      />
      <g fill="#4a221e">
        <circle cx="19" cy="24" r="1.5" />
        <circle cx="29" cy="24" r="1.5" />
      </g>
      <path stroke="#a34e32" strokeWidth="1.6" d="M21 29q3 4 6 0" fill="none" />
    </svg>
  );
}
const cover = (k) => art("covers" + k.w);
const picture = (k) => art(k.img || "covers" + k.w);
const story = (k) => content(k).story;
const dueFor = (x) => x.due || (x.w === 1 ? 15 : 8);
const upcoming = (x) => Math.max(19, dueFor(x) + 7);
const date = (n) =>
  new Date(2026, 11, n).toLocaleDateString("fr", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
function badge(k) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="180" viewBox="0 0 160 180"><path fill="' +
    ["#086c63", "#663fb2", "#bc5213", "#245993"][k.w] +
    '" stroke="#fac452" stroke-width="6" d="M8 8H152V103Q151 139 80 174Q9 139 8 103Z"/><path fill="#ffcf54" d="M80 20L92 49L124 51L100 72L108 103L80 86L52 103L60 72L36 51L68 49Z"/><text x="80" y="130" fill="white" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="21">' +
    k.name.replace(/[<>&]/g, "").slice(0, 9) +
    "</text></svg>"
  );
}
const svg = (k) =>
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(badge(k));
function Progress({ k }) {
  return (
    <div className="progress">
      {steps.map((s, i) => (
        <div key={s} className={i <= k.state ? "on" : ""}>
          <i>
            {i < k.state ? (
              <Check size={14} />
            ) : i === k.state ? (
              <Mail size={16} />
            ) : null}
          </i>
          {s}
        </div>
      ))}
    </div>
  );
}
function App() {
  const synced = useRef(false);
  const [data, set] = state(() => {
    try {
      const stored = JSON.parse(localStorage.lore_v1) || initial;
      return {
        ...stored,
        kids: stored.kids.map((x) =>
          x.job &&
          !x.job.finishAt &&
          ["review", "revision", "approved"].includes(x.job.stage)
            ? { ...x, job: { ...x.job, finishAt: Date.now() + 5000 } }
            : x,
        ),
      };
    } catch {
      return initial;
    }
  });
  const { kids, plan, tickets = [] } = data;
  const [token, selectTicket] = state(null);
  const ticket = tickets.find((t) => t.key === token);
  const pending = tickets.filter((t) => !t.done);
  const nextTicket = pending.length
    ? Math.min(...pending.map((t) => t.key + 5000))
    : null;
  effect(() => {
    if (!nextTicket) return;
    const timer = setTimeout(
      () => {
        set((prev) => {
          let kids = prev.kids;
          const tickets = prev.tickets.map((t) => {
            if (t.done || t.key + 5000 > Date.now()) return t;
            if (t.kind === "likes")
              kids = kids.map((x, i) =>
                i === t.id ? { ...x, likes: t.value } : x,
              );
            return { ...t, done: true, accept: true };
          });
          return { ...prev, kids, tickets, seen: false };
        });
      },
      Math.max(0, nextTicket - Date.now()) + 5,
    );
    return () => clearTimeout(timer);
  }, [nextTicket]);
  function sendTicket(kind, value, label) {
    const entry = { key: Date.now(), kind, value, label, id, done: false };
    selectTicket(entry.key);
    save({ tickets: [entry, ...tickets] });
    go("ticket");
  }
  function resolveTicket(t, accept) {
    save({
      seen: false,
      tickets: tickets.map((v) =>
        v.key === t.key ? { ...v, done: true, accept } : v,
      ),
      kids: kids.map((x, i) =>
        i === t.id && accept && t.kind === "likes"
          ? { ...x, likes: t.value }
          : x,
      ),
    });
  }
  function openTicket(t) {
    selectTicket(t.key);
    open("ticket", t.id);
  }
  const save = (o) => set((d) => ({ ...d, ...o }));
  effect(() => {
    try {
      if (!synced.current) localStorage.lore_v1 = JSON.stringify(data);
      synced.current = false;
    } catch {}
    document.body.className =
      (data.large ? "large " : "") + (data.mute ? "still" : "");
  }, [data]);
  effect(() => {
    function sync(e) {
      if (e.key === "lore_v1" && e.newValue) {
        synced.current = true;
        set(JSON.parse(e.newValue));
      }
    }
    function hash() {
      if (location.hash === "#admin") go("admin");
    }
    window.addEventListener("storage", sync);
    window.addEventListener("hashchange", hash);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("hashchange", hash);
    };
  }, []);
  const [request, say] = state("");
  const [page, go] = state(location.hash === "#admin" ? "admin" : ""),
    [id, pick] = state(0),
    [q, type] = state(""),
    [idea, note] = state(""),
    [branch, choose] = state(0),
    [rating, rate] = state(0),
    [draft, preview] = state(null),
    [phase, tick] = state(0),
    [mode, task] = state(""),
    [month, monthTo] = state(0),
    [day, select] = state(15),
    [form, edit] = state({}),
    [shown, show] = state(null);
  const k = kids[id] || kids[0],
    active = kids
      .map((x, i) => ({ x, i }))
      .filter(({ x }) => x.state < 3 && x.state > 0)
      .sort((a, b) => dueFor(a.x) - dueFor(b.x))[0],
    delivery = active?.i ?? kids.findIndex((x) => x.state === 3),
    d = kids[Math.max(0, delivery)];
  const update = (o) =>
    save({ kids: kids.map((x, i) => (i === id ? { ...x, ...o } : x)) });
  const job = k.job;
  const automatic = true;
  const waiting = kids.filter(
    (x) =>
      x.job?.finishAt &&
      ["review", "revision", "approved"].includes(x.job.stage),
  );
  const nextDeadline =
    automatic && waiting.length
      ? Math.min(...waiting.map((x) => x.job.finishAt))
      : null;
  effect(() => {
    if (!nextDeadline) return;
    function finish() {
      const now = Date.now();
      if (now < nextDeadline) {
        timer = setTimeout(finish, nextDeadline - now);
        return;
      }
      set((prev) => {
        let changed = false;
        const kids = prev.kids.map((x, i) => {
          const j = x.job;
          if (
            !j?.finishAt ||
            j.finishAt > now ||
            !["review", "revision", "approved"].includes(j.stage)
          )
            return x;
          changed = true;
          return {
            ...j.letter,
            job: null,
            likes: x.likes,
            state: 3,
            due: 12,
            receipt: {
              address: j.address,
              ref: "LORE-" + (i + 1) + "-" + j.letter.chap + "-V" + j.version,
              reaction: j.reaction,
              auto: true,
              at: j.finishAt,
            },
          };
        });
        return changed ? { ...prev, kids, seen: false } : prev;
      });
    }
    let timer = setTimeout(finish, Math.max(0, nextDeadline - Date.now()));
    return () => clearTimeout(timer);
  }, [nextDeadline]);
  effect(() => {
    if (
      !job &&
      k.receipt?.auto &&
      (page === "status" || (page === "work" && mode === "result"))
    )
      go("read");
  }, [job, k.receipt, page, mode]);

  const changeJob = (patch, nextPage) => {
    const updated = {
      ...job,
      ...patch,
      finishAt:
        ["approved", "revision"].includes(patch.stage) && automatic
          ? Date.now() + 5000
          : null,
    };
    save({
      seen: false,
      kids: kids.map((x, i) => (i === id ? { ...x, job: updated } : x)),
    });
    if (modal.current) modal.current.scrollTop = 0;
    go(nextPage);
  };
  const dispatch = () => {
    if (job?.stage !== "approved") return;
    const receipt = {
      address: job.address,
      ref: "LORE-" + (id + 1) + "-" + job.letter.chap + "-V" + job.version,
      reaction: job.reaction,
    };
    save({
      seen: false,
      kids: kids.map((x, i) =>
        i === id
          ? {
              ...job.letter,
              likes: k.likes,
              state: 2,
              due: upcoming(job.letter),
              receipt,
            }
          : x,
      ),
    });
    go("sent");
  };
  const modal = useRef();
  const open = (p, i = id) => {
    pick(i);
    if (p === "kid") edit({ likes: kids[i].likes });
    if (
      (p === "chat" && kids[i]?.job) ||
      (p === "read" && kids[i]?.job && !kids[i].state)
    )
      p = "status";
    go(p);
    if (p === "calendar") {
      monthTo(0);
      select(new Date(2026, 11, dueFor(d)).getDate());
      monthTo(
        new Date(2026, 11, dueFor(d)).getMonth() === 11
          ? 0
          : new Date(2026, 11, dueFor(d)).getMonth() + 1,
      );
    }
    if (p === "chat") {
      say("");
      choose(0);
      rate(kids[i]?.age <= 6 ? 0 : 1);
      note("");
    }
    if (p === "new")
      edit({ name: "", w: 2, age: 8, likes: "Dinosaures", chap: 1, state: 0 });
  };
  const close = () => {
    if (location.hash === "#admin")
      history.replaceState(null, "", location.pathname + location.search);
    go("");
  };
  effect(() => {
    if (page) {
      modal.current.showModal();
      modal.current.scrollTop = 0;
    } else modal.current.close();
    document.body.style.overflow = page ? "hidden" : "";
  }, [page]);
  function run(m, result) {
    task(m);
    preview(result);
    tick(0);
    go("work");
  }
  effect(() => {
    if (page !== "work") return;
    let timer = setTimeout(
      () => {
        if (phase < 3) tick(phase + 1);
        else if (!job?.finishAt || !automatic || job.stage !== "review")
          go(mode === "result" ? "status" : mode);
      },
      phase === 3 ? 950 : 1350,
    );
    return () => clearTimeout(timer);
  }, [phase, page, automatic, job?.finishAt]);
  function generate(
    b = branch,
    k = kids[id],
    ratingLocal = rating,
    ideaLocal = idea,
  ) {
    if (k.job || k.state !== 3 || k.chap >= 12) return;
    choose(b);
    const letter = {
      ...k,
      line: null,
      end: null,
      riddle: null,
      ...writeChapter(k, b, ratingLocal, ideaLocal),
      chap: k.chap + 1,
      state: 0,
      feedback: ratingLocal,
      previous: [...(k.previous || []), { ...k, previous: undefined }],
      receipt: null,
      job: null,
    };
    save({
      kids: kids.map((x) =>
        x === k ? { ...x, job: makeJob(letter, automatic) } : x,
      ),
    });
    run("result", letter);
  }
  function ask(e) {
    e.preventDefault();
    let s = q.trim(),
      v = s.toLowerCase(),
      i = Math.max(
        0,
        kids.findIndex((x) => v.includes(x.name.toLowerCase())),
      );
    type("");
    if (/calend|date/.test(v)) return open("calendar");
    if (/livr|colis|courrier|arriv/.test(v))
      return open(
        "delivery",
        kids.some((x) => v.includes(x.name.toLowerCase())) ? i : delivery,
      );
    if (/abonn|profil/.test(v)) return open("profile");
    if (/image|dessin|illustr|portrait/.test(v)) return open("studio", i);
    if (/nouve|ajout/.test(v)) return open("new");

    let b =
      kids[i].w < 2 && !kids[i].story && /dragon|comète/.test(v)
        ? 3
        : kids[i].w < 2 && !kids[i].story && /farine|cristaux/.test(v)
          ? 2
          : /reine|robot/.test(v)
            ? 1
            : 0;
    let r = /difficile|simple|dur|court/.test(v)
      ? 0
      : /facile|complexe|longue/.test(v)
        ? 2
        : kids[i].age === 6
          ? 0
          : 1;
    open("chat", i);
    rate(r);
    choose(b);
    say(s);
    if (
      kids[i].state === 3 &&
      kids[i].chap < 12 &&
      !kids[i].story &&
      ((kids[i].w === 0 && /trappe|reine|dragon|farine/.test(v)) ||
        (kids[i].w === 1 && /traces|robot|comète|cristaux/.test(v)))
    )
      return generate(b, kids[i], r, "");
    if (
      !/chapitre|suite|histoire|lettre|lecture|simple|dur|court|facile|difficile/.test(
        v,
      )
    )
      note(s);
  }
  function card(x, i) {
    return (
      <article key={i} className="card">
        <button
          className="poster"
          style={{
            backgroundImage:
              "url(" + (x.job && !x.state ? art("banner") : picture(x)) + ")",
          }}
          onClick={() => open("read", i)}
        >
          <span className="tag">
            <BookOpen size={15} /> Chapitre {x.chap} / 12
          </span>
          <strong>
            {
              [
                "Le château des brumes",
                "La galaxie oubliée",
                "L’île des géants",
                "Le secret du dojo",
              ][x.w]
            }
          </strong>
        </button>
        <div className="cardfoot">
          <button onClick={() => open("kid", i)}>
            <img className="avatar" src={cover(x)} alt="" />
            {x.name}
          </button>
          <button
            className="green"
            onClick={() =>
              open(
                x.job
                  ? "status"
                  : !x.state
                    ? "read"
                    : x.state < 3
                      ? "delivery"
                      : x.chap >= 12
                        ? "read"
                        : "chat",
                i,
              )
            }
          >
            {x.job
              ? x.job.stage === "preview"
                ? "Aperçu"
                : "Demande"
              : !x.state
                ? "Relire"
                : x.state < 3
                  ? "Suivre"
                  : x.chap >= 12
                    ? "Lire"
                    : "Continuer"}
            <ArrowRight size={17} />
          </button>
        </div>
      </article>
    );
  }
  function tracking(x, i, full = false) {
    return (
      <section className="tracking">
        <div className="mail">
          <div>
            <span className="status">
              <Truck size={17} />
              {steps[x.state]}
            </span>
            <h3>{!x.state ? "À valider" : date(dueFor(x))}</h3>
            <b>
              {x.name} · Chapitre {x.chap}
            </b>
          </div>
          <img src={art("mail")} alt="" />
        </div>
        <Progress k={x} />
        {full ? (
          <>
            <p>
              <MapPin size={18} />{" "}
              {x.state === 3
                ? "Lettre reçue à Toulouse"
                : x.state
                  ? "Livraison estimée à Toulouse"
                  : "Validez la lettre pour lancer l’impression."}
            </p>
            {x.state === 2 ? (
              <button
                className="green"
                onClick={() => update({ state: x.state + 1 })}
              >
                Confirmer la réception
              </button>
            ) : null}
            <button className="outline" onClick={() => open("read", i)}>
              Voir la lettre
            </button>
          </>
        ) : (
          <button className="track" onClick={() => open("delivery", i)}>
            Suivre ma lettre <ArrowRight size={18} />
          </button>
        )}
      </section>
    );
  }
  const print = (x) => <Letter x={x} />;
  const visibleLetter =
    page === "status" && job?.stage === "preview"
      ? job.letter
      : page === "read"
        ? k
        : page === "history"
          ? shown
          : null;
  const ready = kids.findIndex((x) => !x.job && x.state === 3 && x.chap < 12);
  const work =
    mode === "result"
      ? [
          "Je retrouve le choix de " + k.name + "…",
          "J’écris la suite pour " + k.name + "…",
          "Je peins la scène…",
          "Je vérifie le niveau de lecture…",
        ]
      : [
          "Je prépare mes pinceaux…",
          "Je dessine le personnage…",
          "J’ajoute les couleurs…",
          "Je pose la dernière étoile…",
        ];
  const title = {
    library: "Bibliothèque",
    calendar: "Calendrier",
    profile: "Profil et réglages",
    notifications: "Notifications",
    new: "Un nouveau héros",
    kid: "Profil de " + k.name,
    chat: "La suite avec Plume",
    studio: "Atelier d’illustration",
    delivery: "Suivi des lettres",
    admin: "Bureau des lettres",
    ticket: "Suivi de la demande",
    review: "Relecture éditoriale",
    status:
      job?.stage === "preview" ? "Votre avis sur la lettre" : "Ma demande",
    shared: "Aperçu transmis",
    read: k.receipt?.auto ? "Aperçu de la lettre" : "Lettre de " + k.name,
    history: "Souvenirs",
    portrait: "Voici votre héros !",
    image: "Votre illustration",
    sent: "Expédition confirmée",
    work: "Plume à l’œuvre",
    reset: "Recommencer la démo ?",
  };
  function picker() {
    return (
      <div className="row">
        {kids.map((x, i) => (
          <button
            className={i === id ? "selected" : ""}
            key={i}
            onClick={() => open(page, i)}
          >
            <img className="avatar" src={cover(x)} alt="" />
            {x.name}
          </button>
        ))}
      </div>
    );
  }
  return (
    <>
      <header>
        <div className="wrap bar">
          <button
            className="logo"
            onClick={() => {
              close();
              scrollTo(0, 0);
            }}
          >
            <Logo />
            Lore
          </button>
          <nav>
            {[
              [House, "Accueil", ""],
              [BookOpen, "Bibliothèque", "library"],
              [CalendarDays, "Calendrier", "calendar"],
            ].map(([Icon, label, p]) => (
              <button
                key={p}
                className={page === p ? "current" : ""}
                onClick={() => {
                  open(p);
                  scrollTo(0, 0);
                }}
              >
                <Icon size={20} />
                {label}
              </button>
            ))}
          </nav>
          <div className="account">
            <button
              aria-label="Notifications"
              className={"bell " + (!data.seen ? "new" : "")}
              onClick={() => {
                save({ seen: true });
                open("notifications");
              }}
            >
              <Bell />
            </button>
            <button
              aria-label="Profil et réglages"
              onClick={() => open("profile")}
            >
              <Mom />
              <span>Camille</span>
              <ChevronDown size={17} />
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        <section className="hero">
          <div className="flight">
            <svg viewBox="0 0 50 42">
              <rect
                x="3"
                y="6"
                width="44"
                height="31"
                rx="4"
                fill="#fff5d5"
                stroke="#e19c47"
                strokeWidth="2"
              />
              <path
                d="M4 9L25 25L46 9"
                fill="none"
                stroke="#e19c47"
                strokeWidth="2"
              />
              <circle cx="25" cy="24" r="5" fill="#ee543a" />
            </svg>
            <Sparkles />
          </div>
          <div className="fire">
            {Array.from({ length: 15 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: ((i * 37) % 97) + "%",
                  top: ((i * 71) % 94) + "%",
                  animationDelay: -i * 0.8 + "s",
                }}
              />
            ))}
          </div>
          <div className="intro">
            <h1>
              Bonjour, Camille ! <Sparkles />
            </h1>
            <p>Je suis Plume, votre complice d’aventures.</p>
            <form onSubmit={ask}>
              <Feather />
              <input
                aria-label="Parler à Plume"
                maxLength="96"
                placeholder="Une idée pour Plume ?"
                value={q}
                onChange={(e) => type(e.target.value)}
              />
              <button aria-label="Envoyer à Plume">
                <ArrowUp />
              </button>
            </form>
            <div className="quick">
              <button
                onClick={() =>
                  ready < 0 ? open("library") : open("chat", ready)
                }
              >
                <WandSparkles />
                {ready < 0 ? "Mes lettres" : "Créer la suite"}
              </button>
              <button onClick={() => open("studio", 0)}>
                <Picture />
                Illustrer
              </button>
              <button onClick={() => open("new")}>
                <Plus />
                Ajouter un héros
              </button>
            </div>
          </div>
        </section>
        {kids.map((x, i) =>
          x.job ? (
            <button
              key={i}
              className="notice"
              onClick={() => open("status", i)}
            >
              <Mail />
              <span>
                {x.name} · Chapitre {x.job.letter.chap} — {stages[x.job.stage]}
              </span>
              <ChevronRight />
            </button>
          ) : x.receipt?.auto && !data.seen ? (
            <button
              key={i}
              className="notice readyMail"
              onClick={() => open("read", i)}
            >
              <Bell />
              <span>
                {x.name} · Histoire validée et cartes livrées · Voir l’aperçu
              </span>
              <ChevronRight />
            </button>
          ) : x.receipt && x.state === 2 ? (
            <button
              key={i}
              className="notice"
              onClick={() => open("delivery", i)}
            >
              <Truck />
              <span>
                Lettre de {x.name} expédiée · Livraison prévue le {date(x.due)}
              </span>
              <ChevronRight />
            </button>
          ) : null,
        )}
        <div className="columns">
          <section>
            <div className="sectionTitle">
              <h2>
                <BookOpen />
                Nos aventures
              </h2>
              <button onClick={() => open("library")}>
                Tout voir <ChevronRight size={18} />
              </button>
            </div>
            <div className="cards">{kids.slice(0, 2).map(card)}</div>
          </section>
          <aside>
            <div className="sectionTitle">
              <h2>
                <Mail />
                {active ? "Prochaine livraison" : "Dernière livraison"}
              </h2>
            </div>
            {tracking(d, delivery)}
          </aside>
        </div>
        <footer>
          <span>Lore · Espace famille</span>
          <button onClick={() => open("profile")}>
            <Settings size={16} /> Réglages
          </button>
        </footer>
      </main>
      <dialog
        data-view={page}
        ref={modal}
        aria-labelledby="modalTitle"
        onCancel={close}
        onClick={(e) => {
          if (e.target === modal.current) close();
        }}
      >
        <div className="inside" key={page}>
          <div className="heading">
            <h2 id="modalTitle">{title[page]}</h2>
            <button aria-label="Fermer" onClick={close}>
              <X />
            </button>
          </div>
          <div className="body">
            {page === "notifications" &&
              tickets.map((t) => (
                <button
                  key={t.key}
                  className="line"
                  onClick={() => openTicket(t)}
                >
                  <Bell />
                  {kids[t.id].name} · {t.label} ·{" "}
                  {t.done ? (t.accept ? "Validé" : "Refusé") : "En relecture"}
                  <ChevronRight />
                </button>
              ))}
            {page === "library" && (
              <>
                <div className="cards">{kids.map(card)}</div>
                <button className="outline" onClick={() => open("new")}>
                  <Plus /> Ajouter un héros
                </button>
              </>
            )}
            {page === "admin" && (
              <Office {...{ kids, open, close, pending, resolveTicket }} />
            )}
            {page === "review" &&
              (job ? (
                <Review
                  key={job.stage + job.version}
                  {...{ job, open, changeJob, dispatch }}
                />
              ) : (
                <Office {...{ kids, open, close, pending, resolveTicket }} />
              ))}
            {page === "status" &&
              (job ? (
                <ParentReview
                  key={job.stage + job.version}
                  {...{ job, changeJob, open, close }}
                />
              ) : (
                <Receipt {...{ k, open }} />
              ))}
            {page === "shared" && (
              <>
                <Bubble>
                  La version {job?.version} est disponible dans le compte de
                  Camille. L’envoi reste bloqué jusqu’à son accord.
                </Bubble>
                <button className="green" onClick={() => open("admin")}>
                  Retour au bureau
                </button>
                <button className="outline" onClick={() => open("status")}>
                  Démo · Voir côté parent
                </button>
              </>
            )}
            {page === "notifications" &&
              kids.map(
                (x, i) =>
                  x.job && (
                    <button
                      className="line"
                      key={i}
                      onClick={() => open("status", i)}
                    >
                      <Bell />
                      {x.name} · Chapitre {x.job.letter.chap} ·{" "}
                      {stages[x.job.stage]}
                      <ChevronRight />
                    </button>
                  ),
              )}
            {page === "notifications" &&
              kids.map((x, i) =>
                x.receipt?.auto ? (
                  <React.Fragment key={i}>
                    <button className="line" onClick={() => open("read", i)}>
                      <BookOpenCheck />
                      {x.name} · Histoire validée · Voir le chapitre {x.chap}
                      <ChevronRight />
                    </button>
                    <button
                      className="line"
                      onClick={() => open("delivery", i)}
                    >
                      <Truck />
                      {x.name} · Cartes livrées · {x.receipt.ref}
                      <ChevronRight />
                    </button>
                  </React.Fragment>
                ) : (
                  <button
                    key={i}
                    className="line"
                    onClick={() => open("delivery", i)}
                  >
                    <Mail />
                    {x.name} · Lettre {x.chap} ·{" "}
                    {x.receipt && x.state === 2
                      ? "Expédition confirmée · " + x.receipt.ref
                      : steps[x.state]}
                    <ChevronRight />
                  </button>
                ),
              )}
            {page === "delivery" && (
              <>
                {picker()}
                {k.receipt && <Receipt {...{ k, open }} compact />}
                {k.job && !k.state ? (
                  <button className="green" onClick={() => go("status")}>
                    Suivre la demande
                  </button>
                ) : (
                  tracking(k, id, true)
                )}
                <button className="link" onClick={() => open("calendar")}>
                  <CalendarDays /> Calendrier
                </button>
              </>
            )}
            {page === "calendar" && (
              <Calendar {...{ month, monthTo, day, select, kids, open }} />
            )}
            {page === "profile" && (
              <>
                <div className="line">
                  <Mom /> Camille · Parent <span>{plan}</span>
                </div>
                <h3>Ma famille</h3>
                {kids.map((x, i) => (
                  <button
                    key={i}
                    className="line"
                    onClick={() => open("kid", i)}
                  >
                    <img className="avatar" src={cover(x)} alt="" />
                    {x.name} · {x.age} ans <ChevronRight />
                  </button>
                ))}
                <h3>
                  Abonnement · {kids.length}/{plans[plan]} profils
                </h3>
                <div className="row">
                  {Object.entries(plans).map(([p, n]) => (
                    <button
                      className={plan === p ? "selected" : ""}
                      disabled={kids.length > n}
                      onClick={() => save({ plan: p })}
                      key={p}
                    >
                      {p} · {n} enfant{n > 1 ? "s" : ""}
                    </button>
                  ))}
                </div>
                <small>
                  Changement simulé, sans paiement. Chaque héros occupe une
                  place.
                </small>
                <h3>Accessibilité</h3>
                {[
                  ["large", "Agrandir le texte"],
                  ["mute", "Réduire les animations"],
                ].map(([key, l]) => (
                  <label key={key} className="line">
                    {l}
                    <input
                      type="checkbox"
                      checked={!!data[key]}
                      onChange={() => save({ [key]: !data[key] })}
                    />
                  </label>
                ))}
                <button className="link" onClick={() => go("reset")}>
                  <RotateCcw /> Réinitialiser la démo
                </button>
              </>
            )}
            {page === "reset" && (
              <>
                <p>
                  Les profils et lettres créés sur cet appareil seront remplacés
                  par les deux exemples.
                </p>
                <button
                  className="green"
                  onClick={() => {
                    localStorage.removeItem("lore_rituals");
                    set(initial);
                    pick(0);
                    type("");
                    close();
                  }}
                >
                  Réinitialiser
                </button>
              </>
            )}
            {page === "kid" && (
              <>
                <img
                  className="wide"
                  src={k.job && !k.state ? art("fox") : cover(k)}
                  alt={k.name}
                />
                <h3>
                  {k.age} ans · {worlds[k.w]}
                </h3>
                <label>
                  Centres d’intérêt
                  <input
                    value={form.likes ?? k.likes}
                    maxLength="48"
                    onChange={(e) => edit({ likes: e.target.value })}
                  />
                </label>
                {pending.some((t) => t.id === id && t.kind === "likes") ? (
                  <button
                    className="outline"
                    onClick={() =>
                      openTicket(
                        pending.find((t) => t.id === id && t.kind === "likes"),
                      )
                    }
                  >
                    Modification en attente
                  </button>
                ) : (
                  <button
                    className="outline"
                    disabled={
                      !form.likes?.trim() || form.likes.trim() === k.likes
                    }
                    onClick={() =>
                      sendTicket(
                        "likes",
                        form.likes.trim(),
                        "Centres d’intérêt",
                      )
                    }
                  >
                    <Send size={17} /> Proposer la modification à l’équipe
                  </button>
                )}
                <button className="green" onClick={() => open("studio")}>
                  <Picture /> Créer une illustration
                </button>
                <button className="line" onClick={() => open("read")}>
                  <BookOpen /> Chapitre {k.chap}
                  <ChevronRight />
                </button>
                <button className="line" onClick={() => go("profile")}>
                  Abonnement {plan}
                  <ChevronRight />
                </button>
              </>
            )}
            {page === "new" &&
              (kids.length >= plans[plan] ? (
                <>
                  <p>Votre formule {plan} est complète.</p>
                  <button className="green" onClick={() => go("profile")}>
                    Gérer mon abonnement
                  </button>
                </>
              ) : (
                <>
                  <Bubble>
                    Choisissez un univers. L’équipe validera le héros et sa
                    première aventure avant de vous les montrer.
                  </Bubble>
                  <div className="tiles">
                    {worlds.map((a, i) => (
                      <button
                        key={a}
                        className={form.w === i ? "selected" : ""}
                        onClick={() =>
                          edit({
                            ...form,
                            w: i,
                            name: names[i],
                            likes: [
                              "Animaux",
                              "Étoiles",
                              "Dinosaures",
                              "Ninjas",
                            ][i],
                          })
                        }
                      >
                        <img src={art("covers" + i)} alt="" />
                        {a}
                      </button>
                    ))}
                  </div>
                  <label>
                    Prénom fictif
                    <input
                      maxLength="14"
                      value={form.name}
                      placeholder={names[form.w]}
                      onChange={(e) => edit({ ...form, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Âge
                    <select
                      value={form.age}
                      onChange={(e) => edit({ ...form, age: +e.target.value })}
                    >
                      {[6, 7, 8, 9, 10, 11, 12].map((a) => (
                        <option key={a} value={a}>
                          {a} ans
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Ce qui passionne votre enfant
                    <input
                      maxLength="48"
                      value={form.likes}
                      onChange={(e) => edit({ ...form, likes: e.target.value })}
                    />
                  </label>
                  <button
                    className="green"
                    onClick={() => {
                      const hero = {
                        ...form,
                        name: form.name.trim() || names[form.w],
                      };
                      const letter = { ...hero, ...content(hero) };
                      save({
                        kids: [
                          ...kids,
                          { ...hero, job: makeJob(letter, automatic) },
                        ],
                      });
                      pick(kids.length);
                      run("result", { ...letter, choice: "Nouveau héros" });
                    }}
                  >
                    <Send size={18} /> Envoyer la demande de création
                  </button>
                </>
              ))}
            {page === "studio" && (
              <>
                {picker()}
                <Bubble>
                  Choisissez un modèle. L’équipe recevra la demande avant de
                  publier votre illustration.
                </Bubble>
                <div className="tiles">
                  {[
                    ["Portrait", "covers" + k.w],
                    ["Blason SVG", "svg"],
                    ...(k.w < 2
                      ? [
                          [next[k.w * 2][0], "scenes" + k.w * 2],
                          [next[k.w * 2 + 1][0], "scenes" + (k.w * 2 + 1)],
                        ]
                      : []),
                  ].map(([l, s]) => {
                    const prev = tickets.find(
                      (t) =>
                        t.id === id &&
                        t.kind === "image" &&
                        t.value === s &&
                        (!t.done || t.accept),
                    );
                    return (
                      <button
                        key={s}
                        onClick={() =>
                          prev ? openTicket(prev) : sendTicket("image", s, l)
                        }
                      >
                        <img
                          src={
                            s === "svg" ? svg({ ...k, name: "Lore" }) : art(s)
                          }
                          alt=""
                        />
                        {l}
                        <span>
                          {prev
                            ? prev.done
                              ? "Voir le fichier"
                              : "En relecture"
                            : "Envoyer la demande"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {page === "ticket" && ticket && (
              <>
                <Bubble>
                  {ticket.label} · {k.name} —{" "}
                  {!ticket.done
                    ? "Demande reçue. Validation automatique dans 5 secondes."
                    : ticket.accept
                      ? "Demande validée !"
                      : "Demande refusée par l’équipe."}
                </Bubble>
                {ticket.kind === "likes" ? (
                  <p>{ticket.value}</p>
                ) : (
                  ticket.accept && (
                    <>
                      <img
                        className="wide contain"
                        src={fileFor(ticket, k)}
                        alt={ticket.label}
                      />
                      <a
                        className="green"
                        download={
                          k.name + (ticket.value === "svg" ? ".svg" : ".webp")
                        }
                        href={fileFor(ticket, k)}
                      >
                        <Download /> Télécharger
                      </a>
                    </>
                  )
                )}
                <button className="green" onClick={close}>
                  Retour à la maison
                </button>
              </>
            )}
            {page === "chat" && (
              <>
                {picker()}
                {request && <div className="reply">{request}</div>}
                {k.state !== 3 || k.chap >= 12 ? (
                  <>
                    <Bubble>
                      {k.chap === 12
                        ? "Cette saison est terminée."
                        : k.state
                          ? "La lettre est en chemin. Confirmez sa réception avant de créer la suite."
                          : "Il reste une lettre à valider."}
                    </Bubble>
                    <button
                      className="green"
                      onClick={() => go(k.state === 3 ? "read" : "delivery")}
                    >
                      Voir la lettre
                    </button>
                  </>
                ) : (
                  <>
                    <Routes
                      {...{ k, branch, choose, rating, rate, idea, note }}
                    />
                    <button
                      className="green make sendRequest"
                      onClick={() => generate()}
                    >
                      <Send size={19} /> Envoyer ma demande pour le chapitre{" "}
                      {k.chap + 1}
                    </button>
                  </>
                )}
              </>
            )}
            {page === "work" && (
              <div className="work" role="status">
                <div className="orbit">
                  <img src={art("fox")} alt="" />
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      style={{
                        transform:
                          "rotate(" + i * 60 + "deg) translateY(-113px)",
                      }}
                    />
                  ))}
                </div>
                <h3 key={phase}>{work[phase]}</h3>
                <progress aria-label="Progression" max="4" value={phase + 1} />
                <p>
                  {phase + 1} / 4 ·{" "}
                  {mode === "result"
                    ? ["Mémoire", "Rédaction", "Illustration", "Relecture"][
                        phase
                      ]
                    : "Illustration"}
                </p>
                <div className="making" key={phase + 4}>
                  <img
                    src={
                      mode === "result"
                        ? k.state
                          ? cover(k)
                          : art("mail")
                        : draft.img === "svg"
                          ? svg(k)
                          : picture(draft)
                    }
                    alt=""
                    className={"phase" + phase}
                  />
                  <div>
                    <b>
                      {mode === "result"
                        ? phase === 0
                          ? draft.choice
                          : "Chapitre " + draft.chap
                        : draft.name}
                    </b>
                    <p>
                      {mode === "result"
                        ? [
                            k.likes,
                            "Préparation du récit à deux voix",
                            "Illustration · " + worlds[k.w],
                            "Validation par l’équipe de relecture",
                          ][phase]
                        : "Atelier de Plume"}
                    </p>
                  </div>
                </div>
                <small>
                  {automatic && job?.finishAt
                    ? "Démo · Validation et livraison en 5 secondes"
                    : "Simulation locale avec Plume"}
                </small>
              </div>
            )}
            {(page === "read" || page === "history") &&
              (() => {
                let x = page === "history" ? shown : k;
                return (
                  <>
                    {page === "read" && x.receipt?.auto && (
                      <DeliveryNotice x={x} open={open} />
                    )}
                    {print(x)}
                    <div className="row">
                      <button
                        onClick={async () => {
                          await document.fonts.ready;
                          await Promise.all(
                            [
                              ...document.querySelectorAll(".printonly img"),
                            ].map((im) => im.decode().catch(() => {})),
                          );
                          window.print();
                        }}
                      >
                        <Printer /> Imprimer
                      </button>
                      {page === "read" && k.state === 3 && k.chap < 12 ? (
                        <button onClick={() => open("chat")}>
                          <Sparkles /> Créer la suite
                        </button>
                      ) : null}
                    </div>
                    <details>
                      <summary>Mission secrète du parent</summary>
                      <p>
                        Avant de lire, cachez le blason sous un coussin. À la
                        dernière ligne, soufflez « Là où l’on s’assoit, une
                        étoile t’attend ». Cherchez ensemble !
                      </p>
                      <a download="etoile.svg" href={svg(x)}>
                        Télécharger le blason de {x.name}
                      </a>
                    </details>
                    {page === "read" &&
                      k.previous?.map((y, i) => (
                        <button
                          className="line"
                          key={i}
                          onClick={() => {
                            show(y);
                            go("history");
                          }}
                        >
                          Chapitre {y.chap} · {story(y)[0]}
                          <ChevronRight />
                        </button>
                      ))}
                    {page === "history" && (
                      <button className="link" onClick={() => go("read")}>
                        Retour à la dernière lettre
                      </button>
                    )}
                  </>
                );
              })()}
            {page === "sent" && (
              <>
                <Receipt {...{ k, open }} />
                <button className="outline" onClick={() => go("admin")}>
                  Retour au bureau
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
      {visibleLetter && (
        <div className="printonly" aria-hidden="true">
          <Letter x={visibleLetter} />
        </div>
      )}
    </>
  );
}
function Bubble({ children }) {
  return (
    <div className="bubble">
      <img src={art("fox")} alt="Plume" />
      <div>{children}</div>
    </div>
  );
}

function Routes({ k, branch, choose, rating, rate, idea, note }) {
  const options = story(k).slice(4);
  const [shake, roll] = state(0);
  return (
    <>
      <div className="question">
        <img src={art("fox")} alt="Plume" />
        <div>
          <h3>Quel chemin a choisi {k.name} ?</h3>
          <span>
            Chapitre {k.chap} · {story(k)[0]}
          </span>
        </div>
      </div>
      <div className="routes" key={k.name + shake}>
        {options.map((label, i) => (
          <button
            key={i}
            style={{ "--i": i }}
            aria-pressed={i === branch}
            onClick={() => choose(i)}
          >
            <img alt="" src={art(routeArt(k, i))} />
            <b>{"ABCD"[i]}</b>
            <span>{label}</span>
            {i === branch && (
              <i>
                <Check strokeWidth={3} size={18} />
              </i>
            )}
          </button>
        ))}
      </div>
      <div className="chance">
        <button
          onClick={() => {
            choose(
              (branch + 1 + Math.floor(Math.random() * (options.length - 1))) %
                options.length,
            );
            roll(shake + 1);
          }}
        >
          <Dices key={shake} size={20} /> Laisser Plume choisir
        </button>
      </div>
      <h3>Comment était la lecture ?</h3>
      <div className="moods">
        {level.map((l, i) => (
          <button key={i} aria-pressed={rating === i} onClick={() => rate(i)}>
            <svg viewBox="0 0 36 36" width="31" height="31" aria-hidden="true">
              <circle
                cx="18"
                cy="18"
                r="17"
                fill={["#ffc488", "#94e3bb", "#ffd966"][i]}
              />
              <g
                stroke="#3b3442"
                strokeWidth="2.3"
                strokeLinecap="round"
                fill="none"
              >
                <path
                  d={
                    [
                      "M9 14l4 2-4 2M27 14l-4 2 4 2M13 25Q18 20 23 25",
                      "M12 14v2M24 14v2M12 22q6 8 12 0",
                      "M8 16q4-6 8 0M22 14h5M12 23q8 5 12-2",
                    ][i]
                  }
                />
              </g>
            </svg>
            {l}
          </button>
        ))}
      </div>
      <details className="secret" open={!!idea}>
        <summary>Glisser un message secret</summary>
        <input
          aria-label="Message secret"
          value={idea}
          maxLength="70"
          placeholder="Sur le billet, il est écrit…"
          onChange={(e) => note(e.target.value)}
        />
      </details>
    </>
  );
}
function Letter({ x }) {
  const { story: s, line, end, riddle } = content(x);
  const Symbol = [Crown, Orbit, Leaf, PawPrint][x.w];
  return (
    <article className={"paper w" + x.w}>
      <div className="mast">
        <span>
          <Symbol size={22} /> Pour {x.name}
        </span>
        <small>Chapitre {x.chap} / 12</small>
      </div>
      <h2>{s[0]}</h2>
      <div className="storypic">
        <img src={picture(x)} alt={s[0]} />
      </div>
      <div className="voices">
        <p>{s[1]}</p>
        <strong>
          <Star size={18} fill="currentColor" /> — {s[2]}
        </strong>
        <p>{s[3]}</p>
        {line && (
          <strong>
            <Star size={18} fill="currentColor" /> — {line}
          </strong>
        )}
        {end && <p>{end}</p>}
      </div>
      <div className="nextpaper">
        <b>
          {x.chap === 12 ? "Fin de la saison" : "Quelle suite choisis-tu ?"}
        </b>
        {x.chap < 12 && (
          <div className="paths">
            {s.slice(4).map((a, i) => (
              <span key={a}>
                <i>{"ABCD"[i]}</i>
                {a}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="puzzle">
        <Compass />
        <div>
          <em>Le défi de Plume</em>
          {riddle ||
            "Lis ce mot à l’envers : " +
              ["TAHC", "ELIOTÉ", "FUŒ", "NEIHC"][x.w]}
        </div>
        <img src={art("fox")} alt="" />
      </div>
    </article>
  );
}
function Calendar({ month, monthTo, day, select, kids, open }) {
  const [rituals, setRituals] = state(() =>
    JSON.parse(localStorage.lore_rituals || "{}"),
  );
  const first = new Date(2026, 11 + month, 1),
    offset = (first.getDay() + 6) % 7,
    count = new Date(2026, 12 + month, 0).getDate();
  const key = (n) => month + "-" + n;
  const events = (n) =>
    kids.flatMap((x, i) =>
      [...(x.previous || []), x]
        .filter(
          (y) =>
            y.state &&
            +new Date(2026, 11 + month, n) === +new Date(2026, 11, dueFor(y)),
        )
        .map((y) => ({ ...y, i, old: y !== x })),
    );
  const change = (n) => {
    monthTo(month + n);
    select(1);
  };
  const winter = [11, 0, 1].includes(first.getMonth());
  const chosen = new Date(2026, 11 + month, day);
  const num = Array.from({ length: count }, (_, i) => i + 1);
  const entries = events(day);
  return (
    <div className="journal">
      <div
        className="season"
        key={month}
        style={{
          backgroundImage:
            "linear-gradient(90deg,#051d4399,transparent 70%),url(" +
            art(winter ? "snow" : "banner") +
            ")",
        }}
      >
        <div className="flakes" aria-hidden="true">
          {Array.from({ length: 23 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 100) + "%",
                animationDelay: -i * 0.61 + "s",
                animationDuration: 3 + (i % 5) + "s",
              }}
            >
              {winter ? "•" : "✦"}
            </i>
          ))}
        </div>
        <div className="month">
          <span>{first.getFullYear()}</span>
          <h3>{first.toLocaleDateString("fr", { month: "long" })}</h3>
          <button aria-label="Mois précédent" onClick={() => change(-1)}>
            <ChevronLeft />
          </button>
          <button aria-label="Mois suivant" onClick={() => change(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="cal" key={"month" + month}>
        {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((a) => (
          <b key={a}>{a}</b>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={i} />
        ))}
        {num.map((n) => (
          <button
            key={n}
            aria-pressed={day === n}
            className={
              (day === n ? "today " : "") +
              (events(n).length ? "parcel " : "") +
              (rituals[key(n)] ? "datebook" : "")
            }
            onClick={() => select(n)}
          >
            {n}
            <span>
              {events(n).length > 0 && <Mail size={14} />}{" "}
              {rituals[key(n)] && <Moon size={13} fill="currentColor" />}
            </span>
          </button>
        ))}
      </div>
      <div className="legend">
        <span>
          <Mail size={16} /> Livraison
        </span>
        <span>
          <Moon size={16} /> Soirée lecture
        </span>
      </div>
      <div className="entry" key={key(day)}>
        <h3>
          {chosen.toLocaleDateString("fr", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </h3>
        {entries.map((x) => (
          <button
            key={x.i + "-" + x.chap}
            className="appointment"
            onClick={() => open(x.old ? "read" : "delivery", x.i)}
          >
            <img src={picture(x)} alt="" />
            <span>
              <b>
                {x.name} · Chapitre {x.chap}
              </b>
              {story(x)[0]}
            </span>
            <em>{steps[x.state]}</em>
            <ChevronRight size={18} />
          </button>
        ))}
        <button
          className="booktime"
          onClick={() => {
            let v = { ...rituals, [key(day)]: !rituals[key(day)] };
            localStorage.lore_rituals = JSON.stringify(v);
            setRituals(v);
          }}
        >
          {rituals[key(day)] ? (
            <>
              <Check /> Lecture prévue à 19 h 30 · Annuler
            </>
          ) : (
            <>
              <CalendarPlus size={19} /> Prévoir une lecture à 19 h 30
            </>
          )}
        </button>
      </div>
    </div>
  );
}

const stages = {
  review: "En relecture",
  revision: "Modification demandée",
  preview: "Aperçu à consulter",
  approved: "Accord reçu",
};
const makeJob = (letter, automatic) => ({
  finishAt: automatic ? Date.now() + 5000 : null,
  letter,
  stage: "review",
  version: 1,
  address:
    letter.previous?.at(-1)?.receipt?.address ||
    "12 allée des Nuages, 31000 Toulouse",
  comment: "",
  reaction: "",
});
function fileFor(t, x) {
  return t.value === "svg" ? svg(x) : art(t.value);
}
function Office({ kids, open, close, pending, resolveTicket }) {
  const queue = kids.map((x, i) => ({ ...x, i })).filter((x) => x.job);
  const sent = kids.filter((x) => x.receipt);
  return (
    <>
      <div className="officeHero">
        <div>
          <small>ADMINISTRATION · DÉMO</small>
          <h3>
            {queue.length + pending.length} demande
            {queue.length + pending.length !== 1 ? "s" : ""} en cours
          </h3>
          Famille de Camille
        </div>
        <img src={art("mail")} alt="" />
      </div>
      {pending.map((t) => (
        <div className="feedback" key={t.key}>
          <b>
            {kids[t.id].name} · {t.label}
          </b>
          {t.kind === "image" ? (
            <img
              className="wide contain"
              src={fileFor(t, kids[t.id])}
              alt={t.label}
            />
          ) : (
            <p>
              {kids[t.id].likes} → {t.value}
            </p>
          )}
          <div className="row">
            <button onClick={() => resolveTicket(t, true)}>
              Valider la demande
            </button>
            <button onClick={() => resolveTicket(t, false)}>Refuser</button>
          </div>
        </div>
      ))}
      {queue.map(({ job, i }) => (
        <button key={i} className="editorial" onClick={() => open("review", i)}>
          <img alt="" src={picture(job.letter)} />
          <span>
            <b>
              {job.letter.name} · Chapitre {job.letter.chap}
            </b>
            {job.letter.chap === 1 ? "Nouveau héros · " : ""}
            {story(job.letter)[0]}
            <em className={job.stage}>
              {stages[job.stage]} · V{job.version}
            </em>
          </span>
          <ChevronRight />
        </button>
      ))}
      {!queue.length && !pending.length && (
        <p>
          Aucune demande en attente. Les nouvelles lettres apparaîtront ici.
        </p>
      )}
      {sent.length > 0 && <h3>Expéditions</h3>}
      {sent.map((x) => (
        <div className="line" key={x.receipt.ref}>
          <Truck />
          {x.name} · {x.receipt.ref} · {steps[x.state]}
        </div>
      ))}
      <button className="outline" onClick={close}>
        <House size={18} /> Retour à l’espace famille
      </button>
    </>
  );
}
function JobHeader({ job }) {
  const x = job.letter;
  return (
    <div className="jobhead">
      <span className="status">
        {stages[job.stage]} · V{job.version}
      </span>
      <b>
        {x.name} · Chapitre {x.chap}
      </b>
      <p>
        {x.age} ans · {worlds[x.w]} · {x.likes}
      </p>
      {x.choice && (
        <p>
          {x.choice} · Lecture précédente : {level[x.feedback]}
        </p>
      )}
    </div>
  );
}
function Review({ job, open, changeJob, dispatch }) {
  const x = job.letter;
  const [edit, setEdit] = state(job.stage === "revision"),
    [parts, setParts] = state([
      ...story(x),
      x.line || "",
      x.end || "",
      x.riddle || "",
    ]);
  const n = story(x).length;
  const fields = [
    "Titre",
    "Récit",
    "Réplique de " + x.name,
    "Suite du récit",
    ...story(x)
      .slice(4)
      .map((_, i) => "Choix " + "ABCD"[i]),
    "Seconde réplique",
    "Fin du récit",
    "Défi",
  ];
  const [artwork, changeArt] = state(x.img || "covers" + x.w);
  const [address, setAddress] = state(job.address);
  const altered =
    address.trim() !== job.address ||
    artwork !== (x.img || "covers" + x.w) ||
    parts.some(
      (v, i) =>
        v.trim() !==
        [...story(x), x.line || "", x.end || "", x.riddle || ""][i],
    );
  const valid = parts.every((v, i) => i >= n || v.trim());

  const [confirmed, confirm] = state(false);
  const [reading, read] = state(false);
  const canEdit = job.stage === "review" || job.stage === "revision";
  const modified = {
    ...x,
    img: artwork,
    story: parts.slice(0, n).map((s) => s.trim()),
    line: parts[n],
    end: parts[n + 1],
    riddle: parts[n + 2],
  };
  function validate() {
    if (!valid || !address.trim() || (!altered && job.stage === "revision"))
      return;
    changeJob(
      {
        letter: modified,
        version: job.version + (job.stage === "revision" ? 1 : 0),
        stage: "preview",
        reaction: "",
        comment: "",
        address: address.trim(),
      },
      "shared",
    );
  }
  return (
    <>
      <JobHeader job={job} />
      {(job.comment || job.reaction) && (
        <div className="feedback">
          <b>Camille · {job.reaction || "Retour du parent"}</b>
          <p>{job.comment}</p>
        </div>
      )}
      {canEdit ? (
        <>
          <div className="row">
            <button
              className={!edit ? "selected" : ""}
              onClick={() => setEdit(false)}
            >
              <BookOpen size={18} /> Aperçu
            </button>
            <button
              className={edit ? "selected" : ""}
              onClick={() => setEdit(true)}
            >
              <PenLine size={18} /> Modifier la lettre
            </button>
          </div>
          {edit ? (
            <div className="corrections">
              {x.w < 2 && (
                <details>
                  <summary>Changer l’illustration</summary>
                  <div className="tiles">
                    {[
                      "covers" + x.w,
                      ...[0, 1, 2, 3].map((b) => routeArt(x, b)),
                    ].map((src, i) => (
                      <button
                        key={src}
                        aria-label={"Illustration " + (i + 1)}
                        className={src === artwork ? "selected" : ""}
                        onClick={() => changeArt(src)}
                      >
                        <img alt="" src={art(src)} />
                      </button>
                    ))}
                  </div>
                </details>
              )}
              {fields.map((f, i) => (
                <label key={i}>
                  {f}
                  <textarea
                    rows={[1, 3, n + 1].includes(i) ? 4 : 2}
                    value={parts[i]}
                    maxLength={
                      [1, 3].includes(i) ? 360 : Math.max(90, parts[i].length)
                    }
                    onChange={(e) =>
                      setParts(
                        parts.map((v, j) => (j === i ? e.target.value : v)),
                      )
                    }
                  />
                </label>
              ))}
            </div>
          ) : (
            <Letter x={modified} />
          )}
          <details>
            <summary>Relecture des agents · simulation</summary>
            <p>V1 · 74/100 — répliques à raccourcir.</p>
            <p>V2 · 94/100 — « {story(x)[2]} »</p>
            <small>Score simulé avant édition · coût indicatif 0,18 €</small>
          </details>
          <label>
            Adresse de livraison fictive
            <input
              value={address}
              maxLength="100"
              onChange={(e) => setAddress(e.target.value)}
            />
          </label>
          {job.stage === "revision" && !altered && (
            <small>
              Modifiez la lettre ou l’adresse avant de renvoyer l’aperçu.
            </small>
          )}
          <button
            className="green make"
            disabled={
              !valid ||
              !address.trim() ||
              (!altered && job.stage === "revision")
            }
            onClick={validate}
          >
            <BookOpenCheck /> Valider et transmettre au parent
          </button>
        </>
      ) : job.stage === "preview" ? (
        <>
          <Bubble>
            Camille doit examiner cette version avant l’expédition.
          </Bubble>
          <button className="outline" onClick={() => open("status")}>
            Démo · Voir côté parent
          </button>
        </>
      ) : (
        <>
          <div className="address">
            <MapPin />
            <div>
              <b>Destinataire · {x.name}</b>
              <p>{job.address}</p>
              <small>Livraison prévue le {date(upcoming(x))}</small>
            </div>
          </div>
          <label className="line">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => confirm(e.target.checked)}
            />{" "}
            Adresse vérifiée · Envoi simulé
          </label>
          <button className="green" disabled={!confirmed} onClick={dispatch}>
            <Truck /> Expédier et confirmer au parent
          </button>
        </>
      )}
      {!canEdit && (
        <>
          <button className="link" onClick={() => read(!reading)}>
            {reading ? "Masquer" : "Relire"} la version validée
          </button>
          {reading && <Letter x={x} />}
        </>
      )}
      <button className="link" onClick={() => open("admin")}>
        <ChevronLeft /> Toutes les demandes
      </button>
    </>
  );
}
function ParentReview({ job, changeJob, open, close }) {
  const [feeling, react] = state(""),
    [msg, write] = state("");
  const x = job.letter;
  const status = {
    review:
      "Demande transmise ! L’équipe vérifie le récit et les illustrations. Vous recevrez un aperçu avant l’envoi.",
    revision:
      "Votre demande de modification a bien été transmise. La prochaine version attendra votre accord.",
    approved:
      "Votre accord est enregistré. L’équipe va expédier la lettre et vous enverra une confirmation.",
  };
  return (
    <>
      <JobHeader job={job} />
      {job.stage === "preview" ? (
        <>
          <Bubble>
            L’équipe a validé cette version. Dites-nous ce que vous en pensez
            avant l’impression.
          </Bubble>
          <Letter x={x} />
          <div className="address">
            <MapPin />
            <span>{job.address}</span>
          </div>
          <h3>Votre réaction</h3>
          <div className="row">
            {["😍 Coup de cœur", "😄 Très drôle", "🤔 À revoir"].map((r) => (
              <button
                key={r}
                aria-pressed={feeling === r}
                className={feeling === r ? "selected" : ""}
                onClick={() => react(feeling === r ? "" : r)}
              >
                {r}
              </button>
            ))}
          </div>
          <label>
            Un commentaire ou une modification ?
            <textarea
              rows="3"
              maxLength="350"
              value={msg}
              onChange={(e) => write(e.target.value)}
              placeholder="Par exemple, raccourcir la dernière réplique…"
            />
          </label>
          <button
            className="outline"
            disabled={!msg.trim() && feeling !== "🤔 À revoir"}
            onClick={() =>
              changeJob(
                {
                  stage: "revision",
                  comment: msg.trim() || "Merci de revoir le texte.",
                  reaction: feeling,
                },
                "status",
              )
            }
          >
            <PenLine size={18} /> Demander une modification
          </button>
          <button
            className="green"
            disabled={feeling === "🤔 À revoir"}
            onClick={() =>
              changeJob(
                { stage: "approved", comment: msg.trim(), reaction: feeling },
                "status",
              )
            }
          >
            <Check /> Donner mon accord pour l’envoi
          </button>
        </>
      ) : (
        <>
          <div className="handoff">
            <img src={art(job.stage === "approved" ? "mail" : "fox")} alt="" />
            <p>{status[job.stage]}</p>
          </div>
          {job.comment && <div className="feedback">{job.comment}</div>}
          <button className="green" onClick={close}>
            Retour à la maison
          </button>
        </>
      )}
    </>
  );
}
function DeliveryNotice({ x, open }) {
  return (
    <section className="arrival" role="status" aria-live="polite">
      <div aria-hidden="true" className="shower">
        {Array.from({ length: 18 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 71) % 100) + "%",
              animationDelay: i * 0.055 + "s",
              background: ["#ffc64a", "#1cb49b", "#ef8759", "#997cee"][i % 4],
            }}
          />
        ))}
      </div>
      <img src={art("mail")} alt="" />
      <div>
        <h3>
          <BookOpenCheck size={23} /> Histoire validée !
        </h3>
        <p>
          <Check size={18} /> Cartes livrées à {x.name}
        </p>
        <button onClick={() => open("delivery")}>
          <Truck size={16} /> Livraison simulée <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}
function Receipt({ k, open, compact = false }) {
  return (
    <>
      {k.receipt && (
        <div className="address">
          <Truck />
          <div>
            <b>
              {k.name} · Chapitre {k.chap} · {steps[k.state]}
            </b>
            <p>{k.receipt.address}</p>
            <p>Réf. {k.receipt.ref}</p>
            <small>
              {k.receipt.auto ? "Cartes livrées · Démo" : "Envoi simulé"} ·{" "}
              {date(dueFor(k))}
            </small>
          </div>
        </div>
      )}
      {!compact && (
        <>
          <Bubble>
            La confirmation est disponible dans les notifications de Camille.
          </Bubble>
          <button className="green" onClick={() => open("notifications")}>
            <Bell size={18} /> Voir les notifications du parent
          </button>
        </>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
