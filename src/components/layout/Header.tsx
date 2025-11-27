'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap, ScrollToPlugin } from '@/lib/gsap';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Code2 } from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollToPlugin);

const navLinks = [
  { name: 'Práctica', href: '#about' },
  { name: 'Casos', href: '#projects' },
  { name: 'Stack tecnológico', href: '#skills' },
  { name: 'Contacto', href: '#contact' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    
    gsap.from(headerRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.5,
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    gsap.to(window, { duration: 1, scrollTo: href, ease: 'power2.inOut' });
    setMobileMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
        scrolled ? 'bg-background/80 backdrop-blur-sm border-b border-border' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" passHref>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M2 20L12 4l10 16H2Z" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">
                  Agrufino Guzman
                </span>
                <span className="text-md font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                  Sistemas & Experiencia
                </span>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground rounded-full"
              >
                {link.name}
              </a>
            ))}
            <Button asChild variant="default" className="ml-4 rounded-full px-6">
              <a href="#contact" onClick={(e) => handleNavLinkClick(e, '#contact')}>
                Inicia un proyecto
              </a>
            </Button>
          </nav>

          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu />
                  <span className="sr-only">Abrir menú</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-background">
                <nav className="flex flex-col space-y-6 pt-16">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavLinkClick(e, link.href)}
                      className="text-lg font-medium text-foreground hover:text-primary-foreground"
                    >
                      {link.name}
                    </a>
                  ))}
                  <Button asChild className="mt-4">
                    <a href="#contact" onClick={(e) => handleNavLinkClick(e, '#contact')}>
                      Inicia un proyecto
                    </a>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
