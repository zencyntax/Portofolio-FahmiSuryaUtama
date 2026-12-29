import type { Project } from '../../data/types';

interface ProjectMockupProps {
  project: Project;
  fill?: boolean;
}

export function ProjectMockup({ project, fill = false }: ProjectMockupProps) {
  const frameClass = fill
    ? 'relative h-full min-h-[145px] w-full overflow-hidden rounded-2xl border border-[var(--border-card)]'
    : 'relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-card)]';

  if (project.image) {
    return (
      <div className={`${frameClass} bg-[var(--bg-subtle)]`}>
        <img
          src={project.image}
          alt=""
          width={1280}
          height={800}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  if (project.slug === 'siaga-gunung') {
    return (
      <div
        aria-hidden="true"
        className={`${frameClass} bg-gradient-to-br from-[#231015] via-[#121218] to-[#1a131f] p-3.5`}
      >
        <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-[var(--accent)] opacity-25 blur-2xl" />
        <div className="relative mx-auto flex h-full max-w-sm items-center justify-center gap-3">
          <div className="w-36 -rotate-4 rounded-2xl border-2 border-[#2a2a36] bg-[#0e0e13] p-2.5 text-white shadow-2xl">
            <div className="flex items-center justify-between font-mono text-[7.5px] text-neutral-400">
              <span>MAGMA · PVMBG</span>
              <span className="rounded bg-[#d92626]/25 px-1.5 py-0.5 text-[#f05252]">SIAGA</span>
            </div>
            <svg viewBox="0 0 120 46" className="my-2 h-11 w-full">
              <path
                d="M4 42 L34 22 L52 28 L72 10 L94 26 L116 42 Z"
                fill="rgba(217,38,38,0.2)"
              />
              <path
                d="M4 42 L34 22 L52 28 L72 10 L94 26 L116 42"
                fill="none"
                stroke="#f05252"
                strokeWidth="2"
              />
              <circle cx="72" cy="10" r="3" fill="#f05252" />
            </svg>
            <div className="space-y-1">
              <div className="flex items-center justify-between rounded bg-white/5 px-1.5 py-0.5 text-[7.5px]">
                <span>3D Terrain Relief</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#d92626]" />
              </div>
              <div className="flex items-center justify-between rounded bg-white/5 px-1.5 py-0.5 text-[7.5px]">
                <span>KRB I · II · III</span>
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              </div>
            </div>
          </div>

          <div className="hidden w-28 rotate-5 rounded-2xl border-2 border-[#2a2a36] bg-[#16161f] p-2.5 text-white shadow-2xl sm:block">
            <div className="font-mono text-[7.5px] text-[#f05252]">FASTAPI LIVE</div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-4/5 rounded-full bg-white/80" />
              <div className="h-1 w-3/5 rounded-full bg-white/35" />
              <div className="mt-2 rounded-md border border-[#d92626]/40 bg-[#d92626]/15 px-1.5 py-1 text-center font-mono text-[7.5px] text-white">
                Flutter · 3D Map
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${frameClass} bg-gradient-to-br from-[#121622] via-[#121218] to-[#241117] p-3.5`}
    >
      <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-[#d92626] opacity-20 blur-2xl" />
      <div className="relative mx-auto flex h-full max-w-sm items-center justify-center gap-3">
        <div className="w-36 rotate-2 rounded-2xl border-2 border-[#2d2d3a] bg-[#0f1016] p-2.5 text-white shadow-2xl">
          <div className="flex items-center justify-between font-mono text-[7.5px] text-neutral-400">
            <span>VELONG · FLUTTER</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="my-2 flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="h-14 w-14">
              <circle cx="32" cy="32" r="24" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="5" />
              <circle
                cx="32"
                cy="32"
                r="24"
                fill="none"
                stroke="#f05252"
                strokeWidth="5"
                strokeDasharray="112 151"
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
              />
              <circle
                cx="32"
                cy="32"
                r="16"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="4"
                strokeDasharray="76 100"
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
              />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-1 text-center font-mono text-[7px]">
            <span className="rounded bg-white/6 px-1 py-0.5 text-[#f05252]">Workout</span>
            <span className="rounded bg-white/6 px-1 py-0.5 text-sky-300">Hydration</span>
          </div>
        </div>
      </div>
    </div>
  );
}
