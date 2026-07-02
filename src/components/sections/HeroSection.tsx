import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionContainer } from "@/components/ui/SectionContainer";

export function HeroSection() {
  return (
    <section id="hero" className="pb-20 pt-32 sm:pb-28 sm:pt-40">
      <SectionContainer className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-cyan-200/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100">
            Smart contract tooling for the Stellar ecosystem
          </p>
          <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
            Build, test, and ship Soroban contracts faster.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-9 text-slate-300">
            Soroban Lab brings curated templates, examples, and workflow guidance into a focused developer launchpad for teams building on Stellar smart contracts.
          </p>
          <div id="get-started" className="mt-10 flex flex-col gap-4 sm:flex-row">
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
          <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-5 text-xs leading-6 text-slate-300 sm:p-6 sm:text-sm sm:leading-7">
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
          <div className="mt-5 rounded-3xl border border-cyan-200/20 bg-cyan-300/10 px-6 py-5 text-cyan-50 backdrop-blur sm:absolute sm:-bottom-8 sm:-right-8 sm:mt-0">
            <p className="text-sm text-cyan-100/80">Local simulation</p>
            <p className="mt-1 text-2xl font-semibold">Ready in 42ms</p>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
