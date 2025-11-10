const maturityItems = [
  {
    stage: "観察段階",
    signals: [
      "現場でExcelや紙ベースの属人業務が多い",
      "AI投資の検討はあるが担当者が不在",
      "“失敗に寛容ではない”という口癖が多い",
    ],
    interventions:
      "課題特定ワークと心理的障壁の見える化を同時に実施。AI導入の“理由付けストーリー”を経営陣と共創。",
  },
  {
    stage: "実験段階",
    signals: [
      "一部部署で生成AIを試行している",
      "成果が曖昧なため全社展開できていない",
      "セキュリティやガバナンスの懸念が強い",
    ],
    interventions:
      "既存モデルを組み合わせたPoCパッケージを設計し、評価指標に心理的納得度を含めたダッシュボードを構築。",
  },
  {
    stage: "拡張段階",
    signals: [
      "業務プロセスにAIを組み込む準備ができている",
      "IT部門と事業部門の連携が断続的",
      "成功事例をどう社内展開するか模索している",
    ],
    interventions:
      "Kotterモデルに基づく変革計画とナレッジマネジメント仕組みを導入し、各部署へのロールアウトを伴走。",
  },
];

export function ReadinessMatrix() {
  return (
    <section
      id="readiness"
      className="rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-inner backdrop-blur sm:p-12"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          3段階の成熟度診断で最適な契約設計へ
        </h2>
        <p className="mt-4 text-base text-slate-300">
          初回ヒアリングで企業の成熟度を判定し、AI導入の心理的障壁と技術要件を同時に整理します。
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {maturityItems.map((item) => (
          <div
            key={item.stage}
            className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/70 p-6"
          >
            <h3 className="text-lg font-semibold text-white">{item.stage}</h3>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-indigo-200">
              典型的なサイン
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {item.signals.map((signal) => (
                <li key={signal} className="flex gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 flex-none rounded-full bg-indigo-300" />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-xl border border-indigo-400/20 bg-indigo-500/10 p-4 text-sm text-indigo-100">
              {item.interventions}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
