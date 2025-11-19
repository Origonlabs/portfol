'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { Github, Linkedin, Twitter, Code2 } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { name: 'GitHub', icon: Github, url: 'https://github.com' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com' },
  { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
];

const footerLinks = [
    {name: 'About', href: '#about'},
    {name: 'Projects', href: '#projects'},
    {name: 'Skills', href: '#skills'},
    {name: 'Contact', href: '#contact'},
]

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const currentYear = new Date().getFullYear();

  useGSAP(
    () => {
      gsap.from(footerRef.current, {
        opacity: 0,
        y: 50,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 1,
        },
      });
    },
    { scope: footerRef }
  );

  const handleNavLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    gsap.to(window, { duration: 1, scrollTo: href, ease: 'power2.inOut' });
  };

  return (
    <footer
      ref={footerRef}
      className="bg-background border-t border-border/20 mt-20"
    >
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Logo and Branding */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" passHref>
                <div className="flex items-center gap-2 cursor-pointer group mb-4">
                <Code2 className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-[-15deg]" />
                <span className="text-xl font-bold font-headline tracking-tight text-foreground group-hover:text-primary transition-colors">
                    Portfolio Dynamica
                </span>
                </div>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              Crafting digital experiences that inspire and innovate.
            </p>
          </div>
          
          {/* Navigation Links */}
          <div className='flex flex-col items-center'>
            <h3 className="text-lg font-semibold text-foreground mb-4 font-headline">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavLinkClick(e, link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Social Media and Contact */}
          <div className="flex flex-col items-center md:items-end">
             <h3 className="text-lg font-semibold text-foreground mb-4 font-headline">Connect With Me</h3>
            <div className="flex space-x-5 mb-4">
                {socialLinks.map((link) => (
                <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                    <link.icon className="h-6 w-6" />
                    <span className="sr-only">{link.name}</span>
                </a>
                ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/20 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Portfolio Dynamica. Developed by Opendex. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
