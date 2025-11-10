const processSteps = [
  {
    title: "0 → 1 リアリティチェック",
    description:
      "エグゼクティブ・ワークショップで、現状の業務フローと意思決定構造を棚卸し。組織文化診断（Schein, 1992）を用いてAI活用の心理的ハードルを特定します。",
    deliverable:
      "意思決定者向けの“AI投資理解マップ”と、損失回避シナリオに備えたリスク・コミュニケーション設計書。",
  },
  {
    title: "課題再定義とモジュール選定",
    description:
      "TOC（制約理論）とシステム思考をベースに、真のボトルネックを再定義。既存AIモデルのカタログから“業務適合スコア”を算出し、PoC候補を組み合わせます。",
    deliverable:
      "モデルA・B・Cの組合せによる“価値仮説キャンバス”と、投資対効果の実証ロードマップ。",
  },
  {
    title: "心理的安全性を確保したPoC実行",
    description:
      "小規模パイロットを実施し、内田クレペリン検査のような連続評価フレームで現場の感情データも収集。KPIは量的指標＋心理的納得度で追跡します。",
    deliverable:
      "行動変容データと心理指標が一体化したPoCレポート。次フェーズへの意思決定資料を経営会議仕様で提供します。",
  },
  {
    title: "定着支援とナレッジ内製化",
    description:
      "Kotterの8ステップとOODAループを組み合わせ、現場チームが自走できる内製トレーニングパッケージを構築。継続的な最適化とKPI伴走を行います。",
    deliverable:
      "社内AIガイドライン、運用プレイブック、定着度ダッシュボード。月次の経営レポートと共に提供します。",
  },
];

export function ProcessTimeline() {
  return (
    <section
      id="process"
      className="rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-inner backdrop-blur sm:p-12"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          契約までの実践プロセス
        </h2>
        <p className="mt-4 text-base text-slate-300">
          “まずやってみよう”ではなく、“意思決定アルゴリズム”に沿ってAI活用の確度を高める4フェーズ。
        </p>
      </div>
      <div className="mt-10 space-y-6">
        {processSteps.map((step, index) => (
          <div
            key={step.title}
            className="relative rounded-2xl border border-white/10 bg-slate-900/70 p-6 transition hover:border-indigo-300/60 hover:shadow-lg"
          >
            <div className="absolute -left-3 top-8 hidden h-16 w-16 items-center justify-center rounded-full bg-indigo-500 text-2xl font-semibold text-white/90 sm:flex">
              {index + 1}
            </div>
            <span className="inline-flex rounded-full border border-indigo-400/40 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-200 sm:ml-14">
              Step {index + 1}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-white sm:ml-14">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:ml-14">
              {step.description}
            </p>
            <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/70 p-4 text-xs text-indigo-200 sm:ml-14">
              <span className="font-semibold text-white">提供成果物:</span>{" "}
              {step.deliverable}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
