const touchpoints = [
  {
    label: "Discovery",
    details:
      "1. 地域金融機関や商工会議所との共催セミナーで“AI導入の心理障壁”をテーマに講演。\n2. 経営者の課題感を45分のミニ診断でヒアリングし、行動経済学に基づく“意思決定プロファイル”を作成。",
    closeSignal:
      "損失回避の言及が多い場合は、保守的な投資シナリオを提示。早期導入志向なら短期成果を強調。",
  },
  {
    label: "Evidence Session",
    details:
      "1. 経営層向けに、同規模企業の成功パターンをCialdiniの社会的証明で提示。\n2. 現場向けにFoggモデルのマイクロ習慣をワークショップ形式で体験してもらい、“自分事化”を促進。",
    closeSignal:
      "経営者が“現場が使えるか不安”と発言した瞬間が契約提案のチャンス。心理的安全性を保証するサポート体制を明示。",
  },
  {
    label: "Contract Design",
    details:
      "1. プロスペクト理論に基づく“最悪ケースの被害額”と“セーフティネット策”を提示。\n2. 6ヶ月のスプリント計画を提示し、月次で成果と心理的指標をレポートすることを契約条件に含める。",
    closeSignal:
      "意思決定者がリスク分担の質問をしたら、成果未達時のキャンセル保証や追加支援を提案し安心感を醸成。",
  },
];

export function EngagementPlaybook() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-inner backdrop-blur sm:p-12">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          契約獲得のためのタッチポイント設計
        </h2>
        <p className="mt-4 text-base text-slate-300">
          哲学・心理学で裏付けされたシナリオで、初回接点から契約締結までのストーリーを一気通貫で描きます。
        </p>
      </div>
      <div className="mt-10 space-y-5">
        {touchpoints.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-6"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
                  {item.label}
                </span>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                  {item.details}
                </p>
              </div>
              <div className="rounded-xl border border-indigo-300/30 bg-indigo-500/10 p-4 text-sm text-indigo-100 sm:w-64">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-100/80">
                  クロージングシグナル
                </p>
                <p className="mt-2">{item.closeSignal}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
