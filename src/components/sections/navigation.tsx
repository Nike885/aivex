"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const NavLink = ({ href, label, isActive = false }: { href: string; label: string; isActive?: boolean }) => {
  return (
    <Link
      href={href}
      className={cn(
        "flex h-9 items-center justify-center rounded-full px-5 text-[16px] font-medium text-white transition-all duration-300 cursor-pointer whitespace-nowrap",
        isActive ? "bg-white/10" : "hover:bg-white/10 hover:opacity-90"
      )}
    >
      {label}
    </Link>
  );
};

const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setHasScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    return (
        <>
            <header 
                id="top"
                className={cn(
                    "fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-300 ease-in-out",
                    hasScrolled ? "bg-black/50 backdrop-blur-[20px] border-b border-[#2A2A2A]" : "bg-transparent",
                )}
            >
                <div className="px-6 md:px-10 py-6">
                    <div className="mx-auto max-w-[1600px]">
                        <div className="relative flex items-center justify-between">
                            {/* Left side - Logo */}
                            <Link href="/" className="relative z-20 group flex-shrink-0">
                                <div className="font-display text-white text-xl md:text-2xl font-black tracking-tight">
                                    AIVEX <span className="text-white/60">STUDIOS</span>
                                </div>
                            </Link>

                            {/* Center - Navigation Links */}
                            <nav className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-x-6 pointer-events-auto">
                                <NavLink href="/" label="Home" isActive={pathname === '/'} />
                                <NavLink href="/about" label="About" isActive={pathname === '/about'} />
                                <NavLink href="/projects" label="Projects" isActive={pathname === '/projects'} />
                                <NavLink href="/pricing" label="Pricing" isActive={pathname === '/pricing'} />
                                <NavLink href="/contact" label="Contact" isActive={pathname === '/contact'} />
                            </nav>

                            {/* Right side - Mobile menu button or invisible spacer on desktop */}
                            <div className="relative z-20 flex-shrink-0">
                                <button 
                                    onClick={() => setIsOpen(!isOpen)} 
                                    className={cn(
                                        "lg:hidden h-8 w-8 flex items-center justify-center",
                                        "relative"
                                    )}
                                    aria-label="Toggle menu"
                                    aria-expanded={isOpen}
                                >
                                    <div className="relative w-6 h-4">
                                        <span className={cn(
                                            "block absolute h-0.5 w-full bg-white transition-all duration-300 ease-in-out",
                                            isOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                                        )}></span>
                                        <span className={cn(
                                            "block absolute h-0.5 w-full bg-white transition-all duration-300 ease-in-out",
                                            isOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : "bottom-0"
                                        )}></span>
                                    </div>
                                </button>
                                {/* Invisible spacer for desktop to maintain balance */}
                                <div className="hidden lg:block w-8 h-8"></div>
                            </div>

                        </div>
                    </div>
                </div>
            </header>

            <div 
                className={cn(
                    "fixed inset-0 bg-[#0A0A0A] z-[998] flex flex-col items-center justify-center transition-all duration-300 ease-in-out lg:hidden",
                    isOpen ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"
                )}
            >
                <nav className="flex flex-col items-center gap-y-8">
                    <Link href="/" onClick={() => setIsOpen(false)} className="text-4xl font-display text-white hover:opacity-70 transition-opacity">Home</Link>
                    <Link href="/about" onClick={() => setIsOpen(false)} className="text-4xl font-display text-white hover:opacity-70 transition-opacity">About</Link>
                    <Link href="/projects" onClick={() => setIsOpen(false)} className="text-4xl font-display text-white hover:opacity-70 transition-opacity">Projects</Link>
                    <Link href="/pricing" onClick={() => setIsOpen(false)} className="text-4xl font-display text-white hover:opacity-70 transition-opacity">Pricing</Link>
                    <Link href="/contact" onClick={() => setIsOpen(false)} className="text-4xl font-display text-white hover:opacity-70 transition-opacity">Contact</Link>
                </nav>
            </div>
        </>
    );
};

export default Navigation;