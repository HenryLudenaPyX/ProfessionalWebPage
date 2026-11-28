import type { Lang } from '../i18n/utils';

export interface Project {
  id: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'smtp-mailing-server',
    title: {
      en: 'SMTP Mailing Server',
      es: 'Servidor de Mensajería SMTP',
    },
    description: {
      en: 'Educational project demonstrating SMTP authentication, MIME messages, file attachments, and Base64 encoding from scratch.',
      es: 'Proyecto educativo que demuestra autenticación SMTP, mensajes MIME, archivos adjuntos y codificación Base64 desde cero.',
    },
    tags: ['Python', 'SMTP', 'Networking'],
    repoUrl: 'https://github.com/HenryLudenaPyX/GeneralTools/tree/main/SMTP/SMTP_Mailing_Tool',
    featured: true,
  },
  {
    id: 'cybersecurity-labs',
    title: {
      en: 'Cybersecurity Labs',
      es: 'Laboratorios de Ciberseguridad',
    },
    description: {
      en: 'Documentation and reproducible setups for Active Directory, network protocol exploitation (NFS/DNS), and offensive security labs.',
      es: 'Documentación y entornos reproducibles de Active Directory, explotación de protocolos de red (NFS/DNS) y seguridad ofensiva.',
    },
    tags: ['Active Directory', 'Linux', 'Security'],
    repoUrl: 'https://github.com/HenryLudenaPyX',
  },
  {
    id: 'portfolio-system',
    title: {
      en: 'Dynamic Portfolio Architecture',
      es: 'Portafolio Dinámico Modular',
    },
    description: {
      en: 'Modular, bilingual (i18n) personal website built with Astro Islands, React interactive filters, Tailwind CSS, and SPA view transitions.',
      es: 'Sitio personal modular y bilingüe (i18n) construido con Astro, islas interactivas de React, Tailwind CSS y transiciones tipo SPA.',
    },
    tags: ['Astro', 'React', 'Tailwind'],
    repoUrl: 'https://github.com/HenryLudenaPyX',
  },
];