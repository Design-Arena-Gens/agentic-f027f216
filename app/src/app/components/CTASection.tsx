export function CTASection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-700/60 via-indigo-900/80 to-slate-950 p-10 text-center text-white shadow-2xl sm:p-14">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.35),_transparent_70%)]" />
      <div className="relative mx-auto max-w-3xl">
        <h2 className="text-3xl font-semibold sm:text-4xl">
          90分で“本当にAIが必要か”を言語化します
        </h2>
        <p className="mt-4 text-base text-slate-100">
          専門用語ではなく、心理的な意思決定アルゴリズムに沿った説明で経営会議を動かす資料を作成。
          初回セッションで抱えている課題とAI活用仮説を整理しましょう。
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://cal.com/agentic-strategy/ai-consult"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100"
          >
            無料相談カレンダーを見る
          </a>
          <a
            href="https://agentic-f027f216.vercel.app/docs/intro"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white/90 transition hover:border-white hover:text-white"
          >
            提案資料サンプル
          </a>
        </div>
      </div>
    </section>
  );
}
