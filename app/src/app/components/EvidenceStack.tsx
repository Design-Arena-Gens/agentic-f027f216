const evidenceItems = [
  {
    source: "Daniel Kahneman & Amos Tversky",
    theory: "プロスペクト理論",
    application:
      "意思決定者が感じる損失の重みをパラメータ化し、AI導入の投資回収シナリオを“損失回避の論理”で示す。期待値だけでなく、失敗時のセーフティネットを先に描くことで合意獲得率を向上。",
  },
  {
    source: "Robert Cialdini",
    theory: "説得の6原理",
    application:
      "希少性と社会的証明を重点に、地方企業と同条件の事例を“比較参照”として提示。現場への説明資料は権威と一貫性の原理を活かし、社内稟議を突破するストーリーフレームを整備。",
  },
  {
    source: "BJ Fogg",
    theory: "Fogg行動モデル",
    application:
      "導入初期のPoCでは触媒行動を設計し、動機×能力のバランスが崩れたポイントを即座に補正。AIツール操作を10分以内のマイクロ習慣に分解して“やり切れる”導入体験を作る。",
  },
  {
    source: "Aristotle / Peter Drucker",
    theory: "目的論と目的によるマネジメント",
    application:
      "AI導入を“存在目的を実現する手段”として再定義。ミッション・ビジョンとの接続を明文化し、技術投資が経営理念と矛盾しないことを示すことで反対意見を抑制。",
  },
  {
    source: "John Kotter",
    theory: "変革の8ステップ",
    application:
      "危機意識の共有から短期成果の創出まで、地方企業の組織規模に最適化したステップを用意。段階的に支持者を増やし、AI活用を企業文化と結びつける。",
  },
];

export function EvidenceStack() {
  return (
    <section
      id="evidence"
      className="rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-inner backdrop-blur sm:p-12"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          エビデンスで支える説得設計
        </h2>
        <p className="mt-4 text-base text-slate-300">
          全人類に共通する“人の心の動き”に根ざしたコンサルティング設計で、導入判断の迷いを取り除きます。
        </p>
      </div>
      <div className="mt-10 space-y-4">
        {evidenceItems.map((item) => (
          <div
            key={item.theory}
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 transition hover:border-indigo-300/50"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
              {item.source}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-white">
              {item.theory}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {item.application}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
