import { CTASection } from "@/app/components/CTASection";
import { EngagementPlaybook } from "@/app/components/EngagementPlaybook";
import { EvidenceStack } from "@/app/components/EvidenceStack";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { Hero } from "@/app/components/Hero";
import { PricingCard } from "@/app/components/PricingCard";
import { ProcessTimeline } from "@/app/components/ProcessTimeline";
import { ReadinessMatrix } from "@/app/components/ReadinessMatrix";
import { ValueGrid } from "@/app/components/ValueGrid";

const insights = [
  {
    title: "どの業務からAIを試すべきか？",
    description:
      "制約理論の“ボトルネック特定”に加え、感情曲線分析で“疲弊している業務”を抽出。心理的負担が高い業務ほどAI導入による満足度向上が見込めます。",
  },
  {
    title: "既存モデルをどう組み合わせるか？",
    description:
      "生成AI、予測モデル、OCRなどを機能単位で評価し、互換性とガバナンスをスコアリング。API接続の組み合わせを“モジュール化”し、再利用可能な設計を提供します。",
  },
  {
    title: "投資対効果をどう説明するか？",
    description:
      "財務インパクトだけでなく、行動変容や心理的納得度スコアをKPI化。経営会議の判断軸に合わせた“ストーリーボード型”資料を作成して提示します。",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 px-6 pb-16 pt-8 font-[family-name:var(--font-geist-sans)] text-slate-100 sm:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.25),_transparent_60%)]" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10">
        <Header />
        <Hero />
        <ValueGrid />
        <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-inner backdrop-blur sm:p-12">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              実践インサイト
            </h2>
            <p className="mt-4 text-base text-slate-300">
              既存モデルを活用するAIコンサルティングだからこそ、戦略・心理・技術を横断した視点で価値を生み出します。
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {insights.map((insight) => (
              <div
                key={insight.title}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 transition hover:border-indigo-300/50"
              >
                <h3 className="text-lg font-semibold text-white">
                  {insight.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {insight.description}
                </p>
              </div>
            ))}
          </div>
        </section>
        <ProcessTimeline />
        <ReadinessMatrix />
        <EngagementPlaybook />
        <EvidenceStack />
        <PricingCard />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}
