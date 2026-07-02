import { ButtonLink } from "@/components/ui/ButtonLink";

export function CommunitySection() {
  return (
    <section id="roadmap" className="px-8 py-24">
      <div id="community" className="mx-auto w-[1120px] rounded-[2rem] border border-cyan-200/20 bg-cyan-300/10 p-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100">Community</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-5xl font-semibold tracking-tight text-white">Help shape the next generation of Soroban developer tools.</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Contribute examples, improve contract templates, and suggest roadmap items that make Soroban Lab more useful for builders.
        </p>
        <div className="mt-9 flex justify-center gap-4">
          <ButtonLink href="https://github.com" target="_blank" rel="noreferrer">Contribute on GitHub</ButtonLink>
          <ButtonLink href="#roadmap" variant="secondary">View Roadmap</ButtonLink>
        </div>
      </div>
    </section>
  );
}
