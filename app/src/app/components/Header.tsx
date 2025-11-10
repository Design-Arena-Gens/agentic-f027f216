const navItems = [
  { label: "価値提案", href: "#value" },
  { label: "プロセス", href: "#process" },
  { label: "成熟度診断", href: "#readiness" },
  { label: "エビデンス", href: "#evidence" },
  { label: "料金", href: "#pricing" },
];

export function Header() {
  return (
    <header className="sticky top-6 z-50 mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-white/10 bg-slate-950/70 px-6 py-3 shadow-lg backdrop-blur">
      <a href="#" className="text-sm font-semibold text-white">
        Agentic Consulting Lab
      </a>
      <nav className="hidden items-center gap-6 text-xs font-medium uppercase tracking-[0.2em] text-slate-300 sm:flex">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="transition hover:text-white/90"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a
        href="mailto:consulting@agentic-strategy.jp"
        className="rounded-full border border-indigo-300/40 bg-indigo-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-100 transition hover:border-indigo-200 hover:bg-indigo-500/30 hover:text-white"
      >
        Contact
      </a>
    </header>
  );
}
