export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 px-6 py-20 shadow-2xl sm:px-12 sm:py-24">
      <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-indigo-500/30 blur-3xl" />
      <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="relative mx-auto max-w-4xl text-center text-slate-100">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300">
          地方企業のためのAI戦略パートナー
        </p>
        <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
          人間の意思決定アルゴリズムに沿ったAIコンサルティングで、
          <span className="bg-gradient-to-r from-indigo-200 via-teal-200 to-blue-200 bg-clip-text text-transparent">
            投資判断の不安をゼロに
          </span>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">
          カーネマンやシステム思考、Cialdiniの説得原理など心理学と哲学に根ざした導入プロセスで、
          最小限のリスクでAI活用の成果を検証し、既存モデルを組み合わせた実装まで並走します。
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#process"
            className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/40 transition hover:-translate-y-0.5 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            コンサルティングプロセスを見る
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            月額プラン詳細
          </a>
        </div>
      </div>
    </section>
  );
}
