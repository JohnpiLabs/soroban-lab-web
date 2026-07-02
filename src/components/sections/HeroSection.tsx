import { ButtonLink } from "@/components/ui/ButtonLink";

export function HeroSection() {
  return (
    <section id="hero" className="px-8 pb-28 pt-40">
      <div className="mx-auto grid w-[1120px] grid-cols-[1.05fr_0.95fr] items-center gap-16">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-cyan-200/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100">
            Smart contract tooling for the Stellar ecosystem
          </p>
          <h1 className="text-7xl font-semibold leading-[0.95] tracking-[-0.06em] text-white">
            Build, test, and ship Soroban contracts faster.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-9 text-slate-300">
            Soroban Lab brings curated templates, examples, and workflow guidance into a focused developer launchpad for teams building on Stellar smart contracts.
          </p>
          <div id="get-started" className="mt-10 flex gap-4">
            <ButtonLink href="#docs" className="h-12 px-7">Get Started</ButtonLink>
            <ButtonLink href="#contracts" variant="secondary" className="h-12 px-7">View Contracts</ButtonLink>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/40">
          <div className="mb-5 flex gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-300" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <pre className="overflow-hidden rounded-2xl bg-slate-950 p-6 text-sm leading-7 text-slate-300">
            <code>{`#![no_std]
use soroban_sdk::{contract, symbol_short, Env};

#[contract]
pub struct TokenVault;

impl TokenVault {
  pub fn deploy(env: Env) {
    env.events().publish(
      (symbol_short!("lab"),),
      "contract ready",
    );
  }
}`}</code>
          </pre>
          <div className="absolute -bottom-8 -right-8 rounded-3xl border border-cyan-200/20 bg-cyan-300/10 px-6 py-5 text-cyan-50 backdrop-blur">
            <p className="text-sm text-cyan-100/80">Local simulation</p>
            <p className="mt-1 text-2xl font-semibold">Ready in 42ms</p>
          </div>
        </div>
      </div>
    </section>
  );
}
