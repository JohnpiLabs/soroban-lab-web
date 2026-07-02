import { SectionContainer } from "@/components/ui/SectionContainer";

export function WhySection() {
  return (
    <section id="docs" className="py-20 sm:py-24">
      <SectionContainer>
        <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Why Soroban Lab</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">A focused home base for contract builders.</h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-slate-300">
            <p>
              Soroban Lab is designed to reduce the friction between learning concepts and shipping working smart contracts. It organizes the most common developer needs into a clean landing experience: workflows, contract templates, and contribution paths.
            </p>
            <p>
              The goal is to help teams move from blank repo to validated contract ideas without burying key actions across dashboards, docs pages, or account flows.
            </p>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
