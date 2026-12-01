import { useMemo, useState } from 'react';
import type { Writeup, Difficulty } from '../../data/writeups';
import type { Lang } from '../../i18n/utils';

interface WriteupFilterProps {
  items: Writeup[];
  lang: Lang;
}

const platformStyles: Record<string, string> = {
  HackTheBox: 'text-[#9fef00]',
  TryHackMe: 'text-[#ff3e3e]',
  CTF: 'text-[#a855f7]',
};

const difficultyStyles: Record<Difficulty, string> = {
  Easy: 'bg-green-500/15 text-green-400 border-green-500/30',
  Medium: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  Hard: 'bg-red-500/15 text-red-400 border-red-500/30',
};

export default function WriteupFilter({ items, lang }: WriteupFilterProps) {
  const [search, setSearch] = useState('');
  const [platform, setPlatform] = useState<string>('All');
  const [difficulty, setDifficulty] = useState<'All' | Difficulty>('All');

  // Platforms automatically from the data, with "All" as the first option. Using useMemo to avoid recalculating on every render.
  const platforms = useMemo(() => {
    const unique = new Set<string>(items.map((item) => item.platform));
    return ['All', ...Array.from(unique)];
  }, [items]);

  const difficulties: Array<'All' | Difficulty> = ['All', 'Easy', 'Medium', 'Hard'];

  const handleTagClick = (tag: string) => {
    setSearch((prev) => (prev.toLowerCase() === tag.toLowerCase() ? '' : tag));
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchPlatform = platform === 'All' || item.platform === platform;
      const matchDifficulty = difficulty === 'All' || item.difficulty === difficulty;
      const matchSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description[lang].toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchPlatform && matchDifficulty && matchSearch;
    });
  }, [items, lang, platform, difficulty, search]);

  return (
    <div className="space-y-8">
      {/* Control Bar */}
      <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search by machine, CVE, tool (e.g. BloodHound, Windows)...'
                : 'Buscar por máquina, CVE o herramienta (ej. BloodHound, Windows)...'
            }
            className="w-full px-4 py-2.5 pr-10 rounded-lg bg-cyber-dark/70 border border-white/10 text-cyber-text placeholder:text-cyber-subtext/50 font-mono text-sm focus:outline-none focus:border-cyber-cyan transition-colors"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-cyber-subtext hover:text-cyber-cyan font-mono text-sm cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Platform Filter */}
          <div className="flex flex-wrap gap-2">
            {platforms.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all cursor-pointer ${
                  platform === p
                    ? 'bg-cyber-cyan text-cyber-bg border-cyber-cyan'
                    : 'bg-white/5 text-cyber-subtext border-white/10 hover:border-cyber-cyan/50'
                }`}
              >
                {p === 'All' ? (lang === 'en' ? 'All Platforms' : 'Todas') : p}
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          <div className="flex flex-wrap gap-2">
            {difficulties.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDifficulty(d)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all cursor-pointer ${
                  difficulty === d
                    ? 'bg-cyber-sky text-cyber-dark border-cyber-sky'
                    : 'bg-white/5 text-cyber-subtext border-white/10 hover:border-cyber-sky/50'
                }`}
              >
                {d === 'All' ? (lang === 'en' ? 'Any Level' : 'Cualquier Nivel') : d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-14 font-mono text-cyber-subtext glass-card rounded-2xl">
          {lang === 'en'
            ? '> No writeups match your current filters.'
            : '> Ningún writeup coincide con los filtros actuales.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const platformColor = platformStyles[item.platform] ?? 'text-cyber-cyan';

            return (
              <article
                key={item.id}
                className="glass-card rounded-2xl p-6 flex flex-col hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,171,240,0.15)] group"
              >
                <div className="flex items-center justify-between gap-2 mb-4 text-xs font-semibold">
                  <span className={`font-mono ${platformColor}`}>
                    ● {item.platform}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded border uppercase tracking-wider text-[11px] ${difficultyStyles[item.difficulty]}`}
                  >
                    {item.difficulty}
                  </span>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-bold text-cyber-sky group-hover:text-cyber-cyan transition-colors mb-2 inline-block"
                >
                  {item.title} ↗
                </a>

                <p className="text-sm text-cyber-subtext leading-relaxed flex-1 mb-5">
                  {item.description[lang]}
                </p>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                  {item.tags.map((tag) => {
                    const isSelected = search.trim().toLowerCase() === tag.toLowerCase();
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleTagClick(tag)}
                        className={`px-2.5 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-cyber-cyan text-cyber-bg border-cyber-cyan font-semibold'
                            : 'bg-white/5 text-cyber-text/90 border-transparent hover:border-cyber-cyan/50 hover:text-cyber-cyan'
                        }`}
                      >
                        #{tag}
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}