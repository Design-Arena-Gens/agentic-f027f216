export function Footer() {
  return (
    <footer className="mt-16 flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/10 bg-slate-950/70 px-6 py-6 text-xs text-slate-400 sm:flex-row">
      <p>© {new Date().getFullYear()} Agentic Consulting Lab</p>
      <div className="flex items-center gap-4">
        <a
          href="mailto:consulting@agentic-strategy.jp"
          className="transition hover:text-white"
        >
          メール
        </a>
        <a
          href="https://www.linkedin.com/company/agentic-strategy"
          className="transition hover:text-white"
        >
          LinkedIn
        </a>
        <a
          href="https://note.com/agentic-strategy"
          className="transition hover:text-white"
        >
          Note
        </a>
      </div>
    </footer>
  );
}
