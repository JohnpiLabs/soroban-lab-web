type ContractCardProps = {
  title: string;
  language: string;
  description: string;
};

export function ContractCard({ title, language, description }: ContractCardProps) {
  return (
    <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
          {language}
        </span>
      </div>
      <p className="mt-4 leading-7 text-slate-400">{description}</p>
      <a className="mt-6 inline-flex text-sm font-semibold text-cyan-200 hover:text-cyan-100" href="#contracts">
        View template →
      </a>
    </article>
  );
}
