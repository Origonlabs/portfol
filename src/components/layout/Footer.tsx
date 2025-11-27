'use client';
import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { Github, Linkedin, Twitter } from 'lucide-react';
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
  const currentYear = new Date().getFullYear();

  const handleNavLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    gsap.to(window, { duration: 1, scrollTo: href, ease: 'power2.inOut' });
  };

  return (
    <footer className="bg-background border-t border-border/20 mt-20">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-muted-foreground"
                >
                    <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.236L4.236 8.118V15.882L12 19.764L19.764 15.882V8.118L12 4.236Z"
                    fill="currentColor"
                    />
                </svg>
                <p className="text-sm text-muted-foreground">
                    &copy; {currentYear} Portfolio Dynamica. Developed by Opendex.
                </p>
            </div>
            
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer">
                 {footerLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        onClick={(e) => handleNavLinkClick(e, link.href)}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        {link.name}
                    </a>
                ))}
            </nav>

            <div className="flex justify-center space-x-6 md:order-last">
                {socialLinks.map((link) => (
                <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                >
                    <span className="sr-only">{link.name}</span>
                    <link.icon className="h-5 w-5" />
                </a>
                ))}
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
