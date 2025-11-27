'use client';
import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { name: 'GitHub', icon: Github, url: 'https://github.com/OrigonLabs' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/company/vercel' },
  { name: 'Twitter', icon: Twitter, url: 'https://x.com/vercel' },
];

const navigation = [
  {
    title: 'Navegación',
    links: [
      { name: 'Práctica', href: '#about' },
      { name: 'Casos', href: '#projects' },
      { name: 'Capacidades', href: '#skills' },
      { name: 'Proceso', href: '#process' },
    ],
  },
  {
    title: 'Servicios',
    links: [
      { name: 'Diseño de sistemas', href: '#projects' },
      { name: 'Arquitectura edge', href: '#skills' },
      { name: 'Experiencias AI', href: '#projects' },
      { name: 'Aceleración de producto', href: '#contact' },
    ],
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleNavLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    gsap.to(window, { duration: 1, scrollTo: href, ease: 'power2.inOut' });
  };

  return (
    <footer className="relative mt-24 border-t border-white/10 bg-gradient-to-b from-background via-background to-black">
      <div className="absolute inset-x-0 top-0 mx-auto h-px w-11/12 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2">
            <div className="vercel-panel p-8">
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Alianzas</p>
              <h3 className="mt-4 font-headline text-3xl font-semibold text-foreground">
                Solo colaboro a través de Opendex
              </h3>
              <p className="mt-4 text-sm text-muted-foreground">
                Si representas a una compañía con visión afín y deseas explorar una alianza con Opendex,
                comparte el contexto corporativo. No tomo proyectos particulares ni freelance.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={(e) => handleNavLinkClick(e, '#contact')}
                  className="inline-flex items-center rounded-full border border-white/30 px-5 py-2 text-sm font-medium text-foreground transition hover:bg-white/10"
                >
                  Enviar propuesta <ArrowUpRight className="ml-2 h-4 w-4" />
                </a>
                <a
                  href="mailto:agrufino@opendex.dev"
                  className="inline-flex items-center rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-foreground transition hover:bg-white/20"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  agrufino@opendex.dev
                </a>
              </div>
            </div>
          <div className="grid gap-8 md:grid-cols-2">
            {navigation.map((section) => (
              <div key={section.title}>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground/70">{section.title}</p>
                <ul className="mt-4 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavLinkClick(e, link.href)}
                        className="text-sm text-muted-foreground transition hover:text-foreground"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground/70">Social</p>
              <div className="mt-4 flex space-x-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 p-2 text-muted-foreground transition hover:text-foreground"
                  >
                    <span className="sr-only">{link.name}</span>
                    <link.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-muted-foreground">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.236L4.236 8.118V15.882L12 19.764L19.764 15.882V8.118L12 4.236Z"
                fill="currentColor"
              />
            </svg>
            <div>
              <p>&copy; {currentYear} Opendex Cloud Platform. o sus empresas afiliadas. Todos los derechos reservados.</p>
              <p className="text-xs text-muted-foreground/70">Disponible para proyectos remotos y en sitio.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground/70">
            <span>Español / Inglés</span>
            <span>&middot;</span>
            <span>LatAm · Europa · Norteamérica</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
