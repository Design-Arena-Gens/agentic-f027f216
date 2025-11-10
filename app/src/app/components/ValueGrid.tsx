const valueItems = [
  {
    title: "行動経済学で意思決定の障壁を低減",
    evidence:
      "プロスペクト理論（Kahneman & Tversky, 1979）に基づく損失回避シミュレーションで、不確実性を可視化し投資判断の心理的負担を軽減します。",
    payoff:
      "“失敗できない”という恐れを定量化し、最小限のPoCと段階的投資で経営会議の承認が通りやすくなります。",
  },
  {
    title: "社会的証明で組織内の合意形成を加速",
    evidence:
      "Cialdiniの説得原理（Influence, 1984）をベースに、同業他社・同規模企業の成功パターンを実証データとして提示します。",
    payoff:
      "意思決定者だけでなく現場メンバーの納得感を高め、導入初期の抵抗感を最小化します。",
  },
  {
    title: "行動設計フレームで現場定着を支援",
    evidence:
      "BJ Fogg行動モデル（Trigger × Ability × Motivation）に沿って、AIツールを日次業務へ組み込むためのマイクロステップを設計します。",
    payoff:
      "“使い続けられる運用”に直結し、ツール導入だけで終わらない定着支援を提供します。",
  },
  {
    title: "哲学的ロジックで未来像を構築",
    evidence:
      "アリストテレスの三段論法とドラッカーの目的志向マネジメントを応用し、企業の存在意義とAI活用の整合性を説明します。",
    payoff:
      "経営層が納得する“なぜ今AIなのか”の物語を作り、社内の説得プロセスをスムーズにします。",
  },
];

export function ValueGrid() {
  return (
    <section
      id="value"
      className="rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-inner backdrop-blur-sm sm:p-12"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          人間のアルゴリズムを理解したアプローチ
        </h2>
        <p className="mt-4 text-base text-slate-300">
          心理学・行動科学のエビデンスを活用し、AI導入に伴う意思決定の抵抗を体系的に解消します。
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {valueItems.map((item) => (
          <div
            key={item.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-300/60 hover:shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/10 opacity-0 transition group-hover:opacity-100" />
            <div className="relative">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {item.evidence}
              </p>
              <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/70 p-4 text-sm text-indigo-200">
                {item.payoff}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
