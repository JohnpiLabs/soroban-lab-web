import { SectionContainer } from "@/components/ui/SectionContainer";
import { ContractCard } from "@/components/ui/ContractCard";

const contracts = [
  { title: "Token Vault", language: "Rust", description: "A placeholder vault contract for deposits, withdrawals, and balance accounting patterns." },
  { title: "Access Registry", language: "Rust", description: "A role registry starter for permissioned contract methods and admin-controlled updates." },
  { title: "Milestone Escrow", language: "Rust", description: "A milestone-based escrow example for structured releases and contributor payouts." },
];

export function FeaturedContractsSection() {
  return (
    <section id="contracts" className="py-20 sm:py-24">
      <SectionContainer>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Featured Contracts</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Placeholder templates for common ideas.</h2>
          </div>
          <a href="#contracts" className="text-sm font-semibold text-cyan-200 hover:text-cyan-100">Browse all placeholders →</a>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {contracts.map((contract) => <ContractCard key={contract.title} {...contract} />)}
        </div>
      </SectionContainer>
    </section>
  );
}
