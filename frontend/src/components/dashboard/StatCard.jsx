function StatCard({
  title,
  value,
  description,
  icon: Icon,
}) {
  return (
    <article className="glass relative overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{title}</p>

          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            {value}
          </h3>

          <p className="mt-2 text-sm text-slate-500">{description}</p>
        </div>

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,0.08)]">
          <Icon size={20} />
        </div>
      </div>
    </article>
  );
}

export default StatCard;
