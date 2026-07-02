import { ContractCard } from "@/components/ui/ContractCard";

const contracts = [
  { title: "Token Vault", language: "Rust", description: "A placeholder vault contract for deposits, withdrawals, and balance accounting patterns." },
  { title: "Access Registry", language: "Rust", description: "A role registry starter for permissioned contract methods and admin-controlled updates." },
  { title: "Milestone Escrow", language: "Rust", description: "A milestone-based escrow example for structured releases and contributor payouts." },
];

export function FeaturedContractsSection() {
  return (
    <section id="contracts" className="px-8 py-24">
      <div className="mx-auto w-[1120px]">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Featured Contracts</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">Placeholder templates for common ideas.</h2>
          </div>
          <a href="#contracts" className="text-sm font-semibold text-cyan-200 hover:text-cyan-100">Browse all placeholders →</a>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-5">
          {contracts.map((contract) => <ContractCard key={contract.title} {...contract} />)}
        </div>
      </div>
    </section>
  );
}
