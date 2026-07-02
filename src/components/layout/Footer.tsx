export function Footer() {
  return (
    <footer className="border-t border-white/10 px-8 py-10">
      <div className="mx-auto flex w-[1120px] items-center justify-between text-sm text-slate-500">
        <p>© 2026 Soroban Lab. Built for Stellar smart contract developers.</p>
        <div className="flex gap-6">
          <a href="#docs" className="hover:text-slate-300">Docs</a>
          <a href="#contracts" className="hover:text-slate-300">Contracts</a>
          <a href="#community" className="hover:text-slate-300">Community</a>
        </div>
      </div>
    </footer>
  );
}
