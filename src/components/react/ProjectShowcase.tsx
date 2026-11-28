import { useMemo, useState } from 'react';
import type { Project } from '../../data/projects';
import type { Lang } from '../../i18n/utils';

interface ProjectShowcaseProps {
  items: Project[];
  lang: Lang;
}

export default function ProjectShowcase({ items, lang }: ProjectShowcaseProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All');

  const allTags = useMemo(() => {
    const unique = new Set<string>();
    items.forEach((p) => p.tags.forEach((t) => unique.add(t)));
    return ['All', ...Array.from(unique)];
  }, [items]);

  const filtered = useMemo(() => {
    if (selectedTag === 'All') return items;
    return items.filter((p) => p.tags.includes(selectedTag));
  }, [items, selectedTag]);

  return (
    <div className="space-y-8">
      {/* Dynamic Filters generated from the tags */}
      <div className="flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold border transition-all cursor-pointer ${
              selectedTag === tag
                ? 'bg-cyber-cyan text-cyber-bg border-cyber-cyan shadow-[0_0_12px_rgba(0,171,240,0.35)]'
                : 'bg-white/5 text-cyber-subtext border-white/10 hover:border-cyber-cyan/50'
            }`}
          >
            {tag === 'All' ? (lang === 'en' ? 'All' : 'Todos') : tag}
          </button>
        ))}
      </div>

      {/* Grid of projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="glass-card rounded-2xl p-7 flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,171,240,0.15)]"
          >
            <div>
              {project.featured && (
                <span className="inline-block mb-3 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30">
                  {lang === 'en' ? 'Featured' : 'Destacado'}
                </span>
              )}

              <h3 className="text-2xl font-bold text-cyber-text mb-3">
                {project.title[lang]}
              </h3>

              <p className="text-sm text-cyber-subtext leading-relaxed mb-6">
                {project.description[lang]}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs bg-white/8 text-cyber-text/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/10 font-mono text-sm">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyber-cyan hover:text-cyber-sky transition-colors"
                  >
                    {lang === 'en' ? 'Source Code ↗' : 'Código Fuente ↗'}
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyber-subtext hover:text-cyber-text transition-colors"
                  >
                    Demo ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}