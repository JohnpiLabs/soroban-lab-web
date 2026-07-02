import { SectionContainer } from "@/components/ui/SectionContainer";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <SectionContainer className="flex flex-col gap-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Soroban Lab. Built for Stellar smart contract developers.</p>
        <div className="flex gap-6">
          <a href="#docs" className="hover:text-slate-300">Docs</a>
          <a href="#contracts" className="hover:text-slate-300">Contracts</a>
          <a href="#community" className="hover:text-slate-300">Community</a>
        </div>
      </SectionContainer>
    </footer>
  );
}
