import { SectionContainer } from "@/components/ui/SectionContainer";
import { FeatureCard } from "@/components/ui/FeatureCard";

const features = [
  { icon: "⚙️", title: "Contract Workflows", description: "Start from practical flows for compiling, testing, deploying, and iterating on Soroban contracts." },
  { icon: "🧪", title: "Testing Patterns", description: "Explore examples that demonstrate predictable local tests and contract behavior validation." },
  { icon: "📦", title: "Reusable Templates", description: "Use placeholder templates for tokens, vaults, registries, and common on-chain primitives." },
  { icon: "🚀", title: "Launch Guidance", description: "Follow a focused path from prototype to testnet with fewer context switches." },
];

export function FeaturesSection() {
  return (
    <section id="examples" className="py-20 sm:py-24">
      <SectionContainer>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Features</p>
        <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">Everything needed for a sharper contract workflow.</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </SectionContainer>
    </section>
  );
}
