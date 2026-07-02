import { FeatureCard } from "@/components/ui/FeatureCard";

const features = [
  { icon: "⚙️", title: "Contract Workflows", description: "Start from practical flows for compiling, testing, deploying, and iterating on Soroban contracts." },
  { icon: "🧪", title: "Testing Patterns", description: "Explore examples that demonstrate predictable local tests and contract behavior validation." },
  { icon: "📦", title: "Reusable Templates", description: "Use placeholder templates for tokens, vaults, registries, and common on-chain primitives." },
  { icon: "🚀", title: "Launch Guidance", description: "Follow a focused path from prototype to testnet with fewer context switches." },
];

export function FeaturesSection() {
  return (
    <section id="examples" className="px-8 py-24">
      <div className="mx-auto w-[1120px]">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Features</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">Everything needed for a sharper contract workflow.</h2>
        <div className="mt-10 grid grid-cols-4 gap-5">
          {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </div>
    </section>
  );
}
