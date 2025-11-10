const deliverables = [
  "月2回の戦略セッション（オンライン or 現地）",
  "経営層向け意思決定レポート（心理的リスク分析付き）",
  "モデル選定・組合せプラン、PoC設計支援",
  "現場定着のためのマイクロトレーニング資料",
  "Slack / Teams での随時サポート（応答24h以内）",
];

export function PricingCard() {
  return (
    <section
      id="pricing"
      className="rounded-3xl border border-indigo-400/40 bg-gradient-to-br from-indigo-500/20 via-slate-950/80 to-cyan-500/20 p-8 shadow-2xl sm:p-12"
    >
      <div className="mx-auto max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
          Retainer
        </span>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          月額20万円からの伴走型AIコンサルティング
        </h2>
        <p className="mt-3 text-sm text-slate-200">
          6か月以上の継続契約で、PoCと組織変革を同時に走らせる“心理的安全性設計”を標準搭載します。
        </p>
        <div className="mt-8 rounded-2xl border border-white/20 bg-slate-950/60 p-6 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-4xl font-bold text-white">
              ¥200,000<span className="text-base font-medium text-slate-300"> / 月〜</span>
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.25em] text-indigo-200">
              6ヶ月コミットメント
            </p>
          </div>
          <a
            href="mailto:consulting@agentic-strategy.jp?subject=AIコンサルティング相談&body=御社名・課題感をご記入ください。"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100 sm:mt-0"
          >
            初回90分セッションを予約
          </a>
        </div>
        <ul className="mt-6 space-y-3 text-sm text-slate-200">
          {deliverables.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-indigo-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs leading-relaxed text-slate-300">
          * 初回1ヶ月で心理的抵抗と投資対効果の仮説を言語化。成果指標に合意できなかった場合は無償キャンセル可。
          <br />
          * 追加のモデル構築や開発が必要な場合は別途お見積りいたします。
        </p>
      </div>
    </section>
  );
}
