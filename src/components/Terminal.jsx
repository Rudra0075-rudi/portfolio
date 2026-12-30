import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { applyTheme, currentTheme, themes } from "../lib/theme";
import { confetti } from "../lib/confetti";
import { dhakaTime } from "../lib/util";

const SECTIONS = { home: "/", projects: "/projects", research: "/#research", about: "/#about", skills: "/#skills", contact: "/#contact", work: "/#work" };
const COMMANDS = ["help", "whoami", "ls", "projects", "open", "cd", "skills", "contact", "email", "github", "linkedin", "theme", "date", "party", "hire", "sudo", "clear", "exit", "echo", "coffee"];

const WELCOME = [
  { kind: "dim", text: "rudra.sh v2026 · type `help` for commands, `esc` to close" },
];

/** Opens with ` (backtick), Ctrl/Cmd+K, or the >_ button in the nav. */
export default function Terminal() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState(WELCOME);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName) && document.activeElement !== inputRef.current;
      if ((e.key === "`" && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("portfolio:terminal", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("portfolio:terminal", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const go = useCallback(
    (to) => {
      setTimeout(() => {
        setOpen(false);
        navigate(to);
      }, 450);
    },
    [navigate],
  );

  const execute = (raw) => {
    const [cmd = "", ...args] = raw.trim().split(/\s+/);
    const arg = args.join(" ");
    const out = (text, kind = "out") => ({ kind, text });

    switch (cmd.toLowerCase()) {
      case "":
        return [];
      case "help":
        return [
          ["whoami", "who is this"],
          ["ls · projects", "list projects"],
          ["open <n|name>", "open a project, e.g. open 2"],
          ["cd <section>", Object.keys(SECTIONS).join(" · ")],
          ["skills", "what I work with"],
          ["contact · email", "reach me / copy my email"],
          ["github · linkedin", "open profiles"],
          ["theme [name]", Object.keys(themes).join(" · ")],
          ["date", "time in Dhaka"],
          ["party", "you'll see"],
          ["clear · exit", ""],
        ].map(([c, d]) => out(`${c.padEnd(20)}${d}`));
      case "whoami":
        return [
          out(`${profile.name}`),
          out("CS graduate, BRAC University (2026). Data analysis, BI and automation."),
          out("Based in Dhaka. Open to full-time roles.", "ok"),
        ];
      case "ls":
      case "projects":
        return projects.map((p, i) => out(`${String(i + 1).padStart(2, "0")}  ${p.slug.padEnd(28)}${p.category}`));
      case "open": {
        if (!arg) return [out("usage: open <number|name>  (try `ls`)", "err")];
        const n = Number(arg);
        const p = Number.isInteger(n) ? projects[n - 1] : projects.find((x) => x.slug.startsWith(arg.toLowerCase()));
        if (!p) return [out(`no project matching "${arg}". try \`ls\``, "err")];
        go(`/projects/${p.slug}`);
        return [out(`opening ${p.shortTitle ?? p.title}…`, "ok")];
      }
      case "cd": {
        const to = SECTIONS[arg.toLowerCase().replace(/^\/|\/$/g, "") || "home"];
        if (!to) return [out(`cd: no such section: ${arg}`, "err")];
        go(to);
        return [out(`→ ${arg || "home"}`, "ok")];
      }
      case "skills":
        return [
          out("data        SQL · Python/Pandas · Power BI · Tableau · Excel"),
          out("automation  n8n · OpenAI/Gemini APIs · Telegram bots · Retool"),
          out("software    React · TypeScript · Node/Express · Laravel · MongoDB"),
          out("research    PyTorch Geometric · scikit-learn · CatBoost"),
        ];
      case "contact":
        return [out(`email     ${profile.email}`), out(`phone     ${profile.phone}`), out(`location  ${profile.location}`)];
      case "email":
        navigator.clipboard?.writeText(profile.email).catch(() => {});
        return [out(`copied ${profile.email} to clipboard`, "ok")];
      case "github":
      case "linkedin":
        window.open(cmd === "github" ? profile.github : profile.linkedin, "_blank", "noopener");
        return [out(`opening ${cmd}…`, "ok")];
      case "theme": {
        if (!arg) return [out(`current: ${currentTheme()}`), out(`available: ${Object.keys(themes).join(", ")}`)];
        if (!applyTheme(arg.toLowerCase())) return [out(`unknown theme "${arg}"`, "err")];
        return [out(`accent set to ${arg.toLowerCase()} ✦`, "ok")];
      }
      case "date":
        return [out(`${dhakaTime()} in Dhaka (GMT+6)`)];
      case "party":
        confetti();
        document.documentElement.classList.add("party");
        setTimeout(() => document.documentElement.classList.remove("party"), 2400);
        return [out("✦ ✦ ✦ party mode ✦ ✦ ✦", "ok")];
      case "hire":
        confetti();
        setTimeout(() => (window.location.href = `mailto:${profile.email}?subject=Let's%20talk`), 1200);
        return [out("excellent choice.", "ok"), out("opening your mail client…")];
      case "sudo":
        if (arg.replace(/\s/g, "") === "hire-me" || arg === "hire me") return execute("hire");
        return [out("nice try. you're not in the sudoers file.", "err")];
      case "rm":
        return [out("absolutely not.", "err")];
      case "coffee":
        return [out("error 418: I'm a teapot.", "err")];
      case "echo":
        return [out(arg)];
      case "clear":
        setLines([]);
        return null;
      case "exit":
        setOpen(false);
        return [];
      default:
        return [out(`command not found: ${cmd}. type \`help\``, "err")];
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const raw = input;
    setInput("");
    setCursor(-1);
    if (raw.trim()) setHistory((h) => [raw, ...h].slice(0, 50));
    const result = execute(raw);
    if (result === null) return;
    setLines((l) => [...l, { kind: "in", text: raw }, ...result]);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(history.length - 1, cursor + 1);
      if (history[next] !== undefined) {
        setCursor(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(Math.max(-1, next));
      setInput(next < 0 ? "" : history[next]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = COMMANDS.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (input.trim() && match) setInput(`${match} `);
    }
  };

  if (!open) return null;

  const colour = { in: "text-ink", out: "text-muted", ok: "text-accent", err: "text-hot", dim: "text-faint" };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-void/60 p-3 backdrop-blur-sm sm:items-center sm:p-6" onPointerDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Terminal"
        className="rise w-full max-w-2xl border border-accent/40 bg-void/95 shadow-[0_0_60px_rgb(var(--accent)/0.18)]"
        style={{ animationDuration: "0.35s" }}
      >
        <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-hot" />
            <span className="h-2.5 w-2.5 bg-accent2" />
            <span className="h-2.5 w-2.5 bg-accent" />
            <span className="ml-3 font-mono text-xs text-faint">rudra@dhaka: ~</span>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="font-mono text-xs text-faint hover:text-accent">
            esc ✕
          </button>
        </div>

        <div
          ref={bodyRef}
          className="max-h-[55vh] min-h-[14rem] overflow-y-auto px-4 py-3 font-mono text-[0.8rem] leading-relaxed"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((l, i) => (
            <p key={i} className={`whitespace-pre-wrap break-words ${colour[l.kind]}`}>
              {l.kind === "in" && <span className="text-accent">❯ </span>}
              {l.text}
            </p>
          ))}
          <form onSubmit={submit} className="flex items-center gap-2">
            <span className="text-accent">❯</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              className="flex-1 bg-transparent text-ink caret-accent outline-none"
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
