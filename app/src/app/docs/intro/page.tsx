import Link from "next/link";

const sections = [
  {
    title: "導入の背景",
    content:
      "地方中小企業ではDX投資の6割がPoCで止まり、組織文化や心理的な抵抗が最大要因と言われています（経産省DXレポート2, 2022）。AIコンサルティングは“意思決定アルゴリズム”に基づく合意形成を支援します。",
  },
  {
    title: "3つの主軸",
    content:
      "1. 行動経済学による意思決定支援\n2. 既存モデルの組合せによる速攻性\n3. 定着を見据えた行動設計とナレッジ内製化",
  },
  {
    title: "次のステップ",
    content:
      "初回90分セッションで経営課題を棚卸しし、心理的・技術的リスクを同時に整理。契約前に必要な社内説明資料をドラフトとして提供します。",
  },
];

export default function IntroPage() {
  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-3xl space-y-8 rounded-3xl border border-white/10 bg-slate-900/70 p-10">
        <Link
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200"
        >
          ← Topへ戻る
        </Link>
        <h1 className="text-3xl font-semibold text-white">
          AIコンサルティング提案資料（ダイジェスト）
        </h1>
        {sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              {section.title}
            </h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300">
              {section.content}
            </p>
          </section>
        ))}
        <div className="rounded-2xl border border-indigo-400/30 bg-indigo-500/10 p-6 text-sm text-indigo-100">
          <p className="font-semibold text-white">
            資料の完全版をご希望の方へ
          </p>
          <p className="mt-2">
            NDA締結後、Cialdini・Kahnemanなどのエビデンスを引用したロジックツリーおよび、既存モデルの組合せ例を提供します。
          </p>
          <a
            href="mailto:consulting@agentic-strategy.jp"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-white px-6 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-900 transition hover:bg-slate-100"
          >
            資料請求
          </a>
        </div>
      </div>
    </div>
  );
}
