import type { Lang } from '../i18n/utils';

export type Platform = string;
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Writeup {
  id: string;
  title: string;
  platform: Platform;
  difficulty: Difficulty;
  url: string;
  tags: string[];
  description: Record<Lang, string>;
}

export const writeups: Writeup[] = [
  {
    id: 'htb-optimum',
    title: 'Optimum',
    platform: 'HackTheBox',
    difficulty: 'Easy',
    url: 'https://github.com/HenryLudenaPyX/Tu-Repositorio-Writeups', // Reemplaza con tu enlace real
    tags: ['Windows', 'CVE-2014-6287', 'HFS'],
    description: {
      en: 'Exploitation of an HttpFileServer (HFS) web server and privilege escalation by abusing a vulnerable executable.',
      es: 'Explotación de un servidor web HttpFileServer de HFS y escalada de privilegios abusando de un ejecutable vulnerable.',
    },
  },
  {
    id: 'thm-ad-basics',
    title: 'AD Basics',
    platform: 'TryHackMe',
    difficulty: 'Medium',
    url: 'https://github.com/HenryLudenaPyX/Tu-Repositorio-Writeups',
    tags: ['Active Directory', 'BloodHound', 'Kerberoasting'],
    description: {
      en: 'Initial enumeration and Active Directory attacks: Kerberoasting, AS-REP Roasting, and graph analysis with BloodHound.',
      es: 'Prácticas de enumeración y ataques iniciales: Kerberoasting, AS-REP Roasting y análisis con BloodHound.',
    },
  },
  {
    id: 'ctf-memory-madness',
    title: 'Memory Madness',
    platform: 'CTF',
    difficulty: 'Hard',
    url: 'https://github.com/HenryLudenaPyX/Tu-Repositorio-Writeups',
    tags: ['Forensics', 'Volatility', 'RAM'],
    description: {
      en: 'Forensic analysis of a RAM memory dump using Volatility to extract plaintext credentials.',
      es: 'Análisis forense de un volcado de memoria RAM usando Volatility para extraer credenciales en texto plano.',
    },
  },
];