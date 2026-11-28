// This component is a typing effect for the hero section of the portfolio. It types out the name and role of the user, 
// and then displays a description. The typing speed is randomized to give a more natural feel.
import { useEffect, useState } from 'react';

interface TypingHeroProps {
  name: string;
  role: string;
  description: string;
}

export default function TypingHero({ name, role, description }: TypingHeroProps) {
  const [displayedName, setDisplayedName] = useState('');
  const [displayedRole, setDisplayedRole] = useState('');
  const [stage, setStage] = useState<'name' | 'role' | 'done'>('name');

  useEffect(() => {
    setDisplayedName('');
    setDisplayedRole('');
    setStage('name');
  }, [name, role]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    if (stage === 'name') {
      if (displayedName.length < name.length) {
        // Naturally randomized typing speed: 25ms - 50ms per letter
        const delay = 25 + Math.random() * 25;
        timeoutId = setTimeout(() => {
          setDisplayedName(name.slice(0, displayedName.length + 1));
        }, delay);
      } else {
        timeoutId = setTimeout(() => setStage('role'), 120);
      }
    } else if (stage === 'role') {
      if (displayedRole.length < role.length) {
        // Even more agile for the subtitle: 12ms - 28ms per letter
        const delay = 12 + Math.random() * 16;
        timeoutId = setTimeout(() => {
          setDisplayedRole(role.slice(0, displayedRole.length + 1));
        }, delay);
      } else {
        timeoutId = setTimeout(() => setStage('done'), 100);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [displayedName, displayedRole, stage, name, role]);

  return (
    <div className="font-mono">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-cyber-sky leading-tight drop-shadow-[0_0_8px_rgba(56,189,248,0.45)] min-h-[1.2em]">
        {displayedName}
        {stage === 'name' && <span className="animate-pulse text-cyber-cyan">_</span>}
      </h1>

      <h2 className="mt-3 text-xl sm:text-2xl md:text-3xl font-bold text-cyber-muted min-h-[2.4em] sm:min-h-[1.5em]">
        {displayedRole}
        {stage === 'role' && <span className="animate-pulse text-cyber-cyan">_</span>}
      </h2>

      <p
        className={`mt-5 text-base sm:text-lg text-cyber-subtext leading-relaxed transition-all duration-500 ${
          stage === 'done' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        {description}
      </p>
    </div>
  );
}