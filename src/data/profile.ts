
// This file contains the profile data for the portfolio, including social links, hero content, core focus areas, certifications, and about content 
// in both ENGLISH and SPANISH. It is used to populate the portfolio with relevant information about the user.
import type { Lang } from '../i18n/utils';

export const socialLinks = {
  github: 'https://github.com/HenryLudenaPyX',
  linkedin: 'https://www.linkedin.com/in/henry-ludeña-002426276',
};

export const heroContent: Record<Lang, { name: string; role: string; description: string }> = {
  en: {
    name: '> Henry Ludeña',
    role: '> Cybersecurity Researcher & Software Engineering Student',
    description:
      'Focused on offensive security, ethical hacking, and building technical projects that connect cybersecurity with real-world challenges.',
  },
  es: {
    name: '> Henry Ludeña',
    role: '> Investigador de Ciberseguridad y Estudiante de Ing. de Software',
    description:
      'Enfocado en seguridad ofensiva, hacking ético y el desarrollo de proyectos técnicos que conectan la ciberseguridad con desafíos del mundo real.',
  },
};

export const coreFocus = [
  'Web Security',
  'Network Security',
  'CTFs',
  'Python',
  'Networking',
  'English',
];

export const certifications = [
  {
    name: 'eJPTv2 (INE) - 2026',
    url: 'https://certs.ine.com/f91145c0-49a1-4579-9941-780377522258#acc.HfNhCSEt',
  },
  {
    name: 'Networking Basics (Cisco) - 2025',
    url: 'https://www.credly.com/badges/5941bf4b-c071-4efd-842d-31d31b634689',
  },
  {
    name: 'Introduction to Cybersecurity (Cisco) - 2025',
    url: 'https://www.credly.com/badges/dff3cf97-94a8-45ae-808d-bbd03de866da',
  },
  {
    name: 'Google Cybersecurity Professional Certificate (Google-Coursera) - 2025',
    url: 'https://coursera.org/share/71bdfaa561a8f506138c24b94ea8025b',
  },
  {
    name: 'Cybersecurity 101 (TryHackMe) - 2025',
    url: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-5SLXMU2BH0.pdf',
  },
];

export const aboutContent: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    paragraphs: string[];
    currentLabel: string;
    currentText: string;
    focusTitle: string;
    achievementsTitle: string;
    certsTitle: string;
    achievements: string[];
  }
> = {
  en: {
    title: '> About Me',
    subtitle: 'Software Engineering Student | Cybersecurity Enthusiast',
    paragraphs: [
      'I am a Software Engineering student from Escuela Politécnica Nacional in Quito with a growing focus on cybersecurity, offensive security, and technical research. Over the past months, I have been building practical experience through CTF competitions, vulnerability research, technical projects, and public writeups focused on documenting both methodology and learning processes.',
      'My academic background in software engineering has allowed me to approach cybersecurity not only from a technical perspective, but also from a systems-oriented mindset. This has led me to develop a strong interest in how technology, security, and real-world infrastructures interact beyond controlled environments.',
      'Currently, my main areas of interest include English, ethical hacking, web security, and offensive security projects. I am particularly interested in the transition between academic cybersecurity environments and real-world vulnerability research, as well as the development of security tools.',
      'Beyond technical skills, I value communication and knowledge sharing as essential parts of the cybersecurity field. This includes creating writeups, building public projects, and participating in conference presentations. I am currently the Secretary of the Debate and Public Speaking Club at my university, where I also participate in inter-university tournaments.',
    ],
    currentLabel: 'At the moment:',
    currentText:
      'I continue expanding my technical foundations while building projects and research that connect cybersecurity, software development, and long-term technological innovation.',
    focusTitle: 'Core Focus',
    achievementsTitle: 'Achievements',
    certsTitle: 'Certifications',
    achievements: [
      'Speaker: "From CTF to Bug Hunting: A Latin American Perspective" (Red Hot Cyber 2026, Rome, Italy)',
      'CTF: Team Tournament Red Hot Cyber 2026 (Rome, Italy) — Top 11/90',
      'CTF: University Team Tournament Cyberminds — Top 6/30',
      'CTF: International Tournament UPS 2025 — Top 26/50',
      'Secretary of the Debate and Public Speaking Club EPN',
    ],
  },
  es: {
    title: '> Sobre Mí',
    subtitle: 'Estudiante de Ingeniería de Software | Entusiasta de la Ciberseguridad',
    paragraphs: [
      'Soy estudiante de Ingeniería de Software en la Escuela Politécnica Nacional de Quito, con un creciente interés en ciberseguridad, seguridad ofensiva e investigación técnica. En los últimos meses he adquirido experiencia práctica mediante competencias CTF, investigación de vulnerabilidades, proyectos técnicos y writeups públicos que documentan tanto la metodología como el aprendizaje.',
      'Mi formación académica en ingeniería de software me ha permitido abordar la ciberseguridad no solo desde una perspectiva técnica, sino también desde una mentalidad orientada a sistemas, entendiendo cómo interactúan la tecnología, la seguridad y las infraestructuras del mundo real.',
      'Actualmente, mis principales áreas de interés incluyen el inglés, el hacking ético, la seguridad web y los proyectos de seguridad ofensiva, especialmente la transición entre entornos académicos y la investigación de vulnerabilidades reales, así como el desarrollo de herramientas de seguridad.',
      'Más allá de lo técnico, valoro la comunicación y el intercambio de conocimiento: redacción de artículos, proyectos públicos y ponencias en conferencias. Actualmente soy Secretario del Club de Debate y Oratoria de mi universidad y participo en torneos interuniversitarios.',
    ],
    currentLabel: 'Por el momento:',
    currentText:
      'Continúo ampliando mis bases técnicas mientras desarrollo proyectos e investigaciones que conectan la ciberseguridad, el desarrollo de software y la innovación tecnológica.',
    focusTitle: 'Enfoque Principal',
    achievementsTitle: 'Logros Destacados',
    certsTitle: 'Certificaciones',
    achievements: [
      'Ponente: "From CTF to Bug Hunting: A Latin American Perspective" (Red Hot Cyber 2026, Roma, Italia)',
      'CTF: Torneo por Equipos Red Hot Cyber 2026 (Roma, Italia) — Top 11/90',
      'CTF: Torneo Universitario Cyberminds — Top 6/30',
      'CTF: Torneo Internacional UPS 2025 — Top 26/50',
      'Secretario del Club de Debate y Oratoria de la EPN',
    ],
  },
};