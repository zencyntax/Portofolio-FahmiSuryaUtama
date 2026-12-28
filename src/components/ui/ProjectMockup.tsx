import type { Project } from '../../data/types';

interface ProjectMockupProps {
  project: Project;
}

export function ProjectMockup({ project }: ProjectMockupProps) {
  if (project.slug === 'catatan-keuangan-mahasiswa') {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-card)] bg-gradient-to-br from-[#1f1014] via-[#121217] to-[#2b1015] p-4"
      >
        <div className="absolute -top-10 -left-10 h-36 w-36 rounded-full bg-[var(--accent)] opacity-25 blur-2xl" />
        <div className="relative mx-auto flex h-full max-w-md items-center justify-center gap-4">
          <div className="w-36 -rotate-6 rounded-2xl border-2 border-[#2a2a34] bg-[#0e0e12] p-2.5 text-white shadow-2xl sm:w-40">
            <div className="flex items-center justify-between text-[9px] text-neutral-400">
              <span>SQLite</span>
              <span>Offline</span>
            </div>
            <div className="mt-2 rounded-xl bg-[#1a1a22] p-2">
              <div className="h-1.5 w-12 rounded-full bg-[#d92626]" />
              <div className="mt-2 flex items-end gap-1.5">
                <span className="h-5 w-2.5 rounded-sm bg-[#d92626]/60" />
                <span className="h-8 w-2.5 rounded-sm bg-[#d92626]" />
                <span className="h-4 w-2.5 rounded-sm bg-[#d92626]/50" />
                <span className="h-7 w-2.5 rounded-sm bg-white/75" />
                <span className="h-6 w-2.5 rounded-sm bg-[#d92626]/80" />
              </div>
            </div>
            <div className="mt-2 space-y-1">
              <div className="flex items-center justify-between rounded-md bg-white/5 px-1.5 py-1 text-[8px]">
                <span>Konsumsi</span>
                <span className="h-1.5 w-8 rounded-full bg-[#d92626]" />
              </div>
              <div className="flex items-center justify-between rounded-md bg-white/5 px-1.5 py-1 text-[8px]">
                <span>Buku & Lab</span>
                <span className="h-1.5 w-5 rounded-full bg-white/50" />
              </div>
            </div>
          </div>

          <div className="hidden w-34 rotate-5 rounded-2xl border-2 border-[#2a2a34] bg-[#16161d] p-2.5 text-white shadow-2xl sm:block">
            <div className="font-mono text-[8px] text-[#f05252]">CSV EXPORT</div>
            <div className="mt-2 space-y-1.5">
              <div className="h-2 w-4/5 rounded-full bg-white/80" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/35" />
              <div className="mt-3 rounded-lg border border-[#d92626]/40 bg-[#d92626]/15 px-2 py-1.5 text-center font-mono text-[8px] text-white">
                Flutter · Dart
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === 'analisis-ketepatan-pengiriman') {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-card)] bg-gradient-to-br from-[#12131a] via-[#171720] to-[#261217] p-4"
      >
        <div className="mx-auto flex h-full max-w-lg flex-col justify-between rounded-xl border border-white/10 bg-[#0e0e12]/90 p-3.5 text-white shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-mono text-[10px] tracking-wider text-neutral-300">
              CORRIDOR TRANSIT · SQL + PANDAS
            </span>
            <span className="rounded-full bg-[#d92626]/20 px-2 py-0.5 font-mono text-[9px] text-[#f05252]">
              Notebook
            </span>
          </div>

          <svg viewBox="0 0 240 76" className="my-1 h-20 w-full">
            <path
              d="M0 60 C35 54, 55 28, 90 34 S145 14, 185 22 S215 10, 240 16 L240 76 L0 76 Z"
              fill="rgba(217,38,38,0.18)"
            />
            <path
              d="M0 60 C35 54, 55 28, 90 34 S145 14, 185 22 S215 10, 240 16"
              fill="none"
              stroke="#f05252"
              strokeWidth="2.2"
            />
            <path
              d="M0 64 C50 60, 100 50, 150 48 S205 40, 240 38"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeDasharray="3 3"
              strokeWidth="1.3"
            />
          </svg>

          <div className="grid grid-cols-3 gap-2">
            {['Rute A', 'Rute B', 'Rute C'].map((corridor, idx) => (
              <div key={corridor} className="rounded-lg bg-white/5 px-2 py-1">
                <span className="block font-mono text-[8px] text-neutral-400">
                  {corridor}
                </span>
                <span className="mt-1 block h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <span
                    style={{ width: `${78 - idx * 22}%` }}
                    className="block h-full rounded-full bg-[#d92626]"
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.category === 'mobile') {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-card)] bg-gradient-to-br from-[#171219] via-[#121217] to-[#261216] p-4"
      >
        <div className="mx-auto flex h-full max-w-md items-center justify-center">
          <div className="w-44 rotate-2 rounded-2xl border-2 border-[#2d2d38] bg-[#101015] p-3 text-white shadow-2xl">
            <div className="flex items-center justify-between font-mono text-[8px] text-neutral-400">
              <span>FIRESTORE SYNC</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-2 space-y-1.5">
              {['Struktur Data', 'Pemrograman Mobile', 'Basis Data'].map((cls, i) => (
                <div
                  key={cls}
                  className="flex items-center justify-between rounded-lg bg-white/6 px-2 py-1.5 text-[8.5px]"
                >
                  <span className="truncate">{cls}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      i === 1 ? 'bg-[#d92626]' : 'bg-white/40'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-card)] bg-gradient-to-br from-[#111318] via-[#16161f] to-[#241317] p-4"
    >
      <div className="mx-auto flex h-full max-w-lg flex-col justify-between rounded-xl border border-white/10 bg-[#0e0e13]/90 p-3.5 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-neutral-300">
            WEST SUMATRA RAINFALL · REACT + TS
          </span>
          <span className="font-mono text-[9px] text-[#f05252]">Padang · Bukittinggi</span>
        </div>
        <div className="my-auto flex items-end justify-between gap-2 pt-3">
          {[42, 68, 54, 86, 74, 48, 63, 90, 58, 44].map((h, i) => (
            <span
              key={i}
              style={{ height: `${Math.round(h * 0.68)}px` }}
              className={`flex-1 rounded-t-sm ${
                i % 3 === 0 ? 'bg-[#d92626]' : 'bg-white/25'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
