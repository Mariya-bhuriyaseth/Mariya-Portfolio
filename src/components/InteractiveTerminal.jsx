import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Terminal as TerminalIcon, RotateCcw } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'clear'];

function buildCommandOutput(cmd) {
  const { profile, about, skillCategories, projects, education } = PORTFOLIO_DATA;
  switch (cmd) {
    case 'help':
      return [
        'Available commands:',
        '  about          -> Profile summary, education & leadership',
        '  skills         -> Categorized cybersecurity, tools & programming skills',
        '  projects       -> Featured security & engineering projects',
        '  experience     -> Internship & cybersecurity training history',
        '  education      -> Academic timeline & CGPA',
        '  contact        -> Verified contact channels & internship availability',
        '  clear          -> Clear terminal output',
      ];
    case 'about':
      return [
        `Name       : ${profile.name}`,
        `Location   : ${profile.location}`,
        `Focus      : ${profile.subtitle}`,
        `Education  : ${education[0].degree} (${education[0].institution})`,
        `Standing   : CGPA 9.38 | Institute Rank 9 | Expected May 2027`,
        `Leadership : ${profile.leadership}`,
        `Summary    : ${about.summary}`,
      ];
    case 'skills':
      return skillCategories.map(
        (cat) => `[${cat.label}] -> ${cat.skills.map((s) => s.name).join(', ')}`
      );
    case 'projects':
      return projects.map(
        (proj, i) =>
          `0${i + 1}. ${proj.title} (${proj.category}) — ${proj.status}\n    Tech: ${proj.technologies.join(', ')}`
      );
    case 'experience':
      return PORTFOLIO_DATA.experience.map(
        (exp) => `• ${exp.title} @ ${exp.organization} [${exp.period}]`
      );
    case 'education':
      return [
        `${education[0].degree} — ${education[0].institution} (${education[0].period}) | CGPA: 9.38 | Rank: 9`,
        `${education[1].degree} — ${education[1].institution} | ${education[1].metrics[0].value}`,
      ];
    case 'contact':
      return [
        `Email  : ${profile.email}`,
        `Status : ${profile.roleBadge}`,
        `Roles  : ${profile.targetRoles.join(', ')}`,
        `GitHub : ${profile.links.github || 'Pending configuration in portfolioData.js'}`,
        `LinkedIn: ${profile.links.linkedin || 'Pending configuration in portfolioData.js'}`,
      ];
    default:
      return [`Command not found: "${cmd}". Type "help" to see supported commands.`];
  }
}

export default function InteractiveTerminal() {
  const prefersReducedMotion = useReducedMotion();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      id: 1,
      command: 'help',
      lines: buildCommandOutput('help'),
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState(['help']);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isTyping, setIsTyping] = useState(false);

  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const typingIntervalRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    return () => {
      if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
    };
  }, []);

  const executeCommand = (rawCommand) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;

    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
      typingIntervalRef.current = null;
    }

    setCmdHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);
    setInput('');

    if (cmd === 'clear') {
      setHistory([]);
      setIsTyping(false);
      return;
    }

    const lines = buildCommandOutput(cmd);
    const entryId = Date.now();

    if (prefersReducedMotion) {
      setHistory((prev) => [...prev, { id: entryId, command: cmd, lines }]);
      setIsTyping(false);
      return;
    }

    // Typing animation line-by-line
    setIsTyping(true);
    setHistory((prev) => [...prev, { id: entryId, command: cmd, lines: [] }]);

    let lineIdx = 0;
    typingIntervalRef.current = setInterval(() => {
      lineIdx += 1;
      setHistory((prev) =>
        prev.map((item) =>
          item.id === entryId ? { ...item, lines: lines.slice(0, lineIdx) } : item
        )
      );
      if (lineIdx >= lines.length) {
        clearInterval(typingIntervalRef.current);
        typingIntervalRef.current = null;
        setIsTyping(false);
      }
    }, 65);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!cmdHistory.length) return;
      const nextIdx =
        historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <section id="terminal" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Interactive Terminal"
          title="Query Portfolio via CLI"
          description="Explore verified credentials, technical stack, projects, and contact details directly through an interactive shell."
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          onClick={() => inputRef.current?.focus()}
          className="cyber-card glow-emerald-soft mx-auto max-w-4xl overflow-hidden rounded-2xl"
        >
          {/* Terminal Window Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#00E5A8]/20 bg-[#0B1726] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#ff5f56]/80" />
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e]/80" />
                <span className="h-3 w-3 rounded-full bg-[#00E5A8]/85" />
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#9BAFC2]">
                <TerminalIcon className="h-3.5 w-3.5 text-[#00E5A8]" />
                <span>visitor@portfolio: ~</span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeCommand('clear');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#00E5A8]/20 bg-[#101F30] px-2.5 py-1 font-mono text-[11px] text-[#9BAFC2] transition-colors hover:border-[#00E5A8] hover:text-[#00E5A8]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Clear</span>
            </button>
          </div>

          {/* Quick Command Chips */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#00E5A8]/12 bg-[#07111F]/70 px-4 py-2.5 sm:px-6">
            <span className="font-mono text-[11px] text-[#9BAFC2]">Quick commands:</span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  executeCommand(cmd);
                  inputRef.current?.focus();
                }}
                className="rounded-md border border-[#00E5A8]/25 bg-[#101F30] px-2.5 py-1 font-mono text-[11px] text-[#00E5A8] transition-colors hover:border-[#00E5A8] hover:bg-[#00E5A8]/15"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Terminal Output Log */}
          <div
            ref={outputRef}
            className="h-80 space-y-4 overflow-y-auto bg-[#07111F]/90 p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-[13px]"
          >
            {history.length === 0 && (
              <p className="text-[#9BAFC2]">
                Terminal cleared. Type <span className="text-[#00E5A8]">help</span> to list
                available commands.
              </p>
            )}

            {history.map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[#00E5A8]">visitor@portfolio:~$</span>
                  <span className="font-semibold text-[#EAF2F8]">{entry.command}</span>
                </div>
                <div className="space-y-1 border-l-2 border-[#00E5A8]/25 pl-3 text-[#9BAFC2]">
                  {entry.lines.map((line, lineIdx) => (
                    <pre
                      key={lineIdx}
                      className="font-mono whitespace-pre-wrap text-[#EAF2F8]/90"
                    >
                      {line}
                    </pre>
                  ))}
                </div>
              </div>
            ))}

            {/* Active Prompt */}
            <div className="flex items-center gap-2 pt-1">
              <label htmlFor="terminal-input" className="shrink-0 text-[#00E5A8]">
                visitor@portfolio:~$
              </label>
              <div className="relative flex flex-1 items-center">
                <input
                  id="terminal-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={isTyping ? 'Executing...' : 'Type a command (e.g. about)...'}
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent font-mono text-xs text-[#EAF2F8] placeholder-[#9BAFC2]/50 focus:outline-none sm:text-[13px]"
                />
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-4 w-2 shrink-0 animate-pulse bg-[#00E5A8]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
