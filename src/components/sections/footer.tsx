import Link from 'next/link';
import { Instagram, Twitter, Linkedin, Youtube, ArrowUp } from 'lucide-react';

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1a1a1a] text-white transition-colors duration-300 hover:bg-white hover:text-black"
    >
        {icon}
    </a>
);

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className="opacity-60 hover:opacity-100 transition-opacity duration-300">
        {children}
    </a>
);

export default function Footer() {
    // Note: The design instruction mentions "Footer navigation pills (HOME, ABOUT, PROJECTS, CONTACT)".
    // However, screenshots of the footer do not show these elements; they are part of the main header navigation.
    // To maintain visual accuracy with the provided screenshots of the final page layout, these pills have been omitted from this footer component.

    return (
        <footer className="bg-black font-sans text-white">
            <div className="mx-auto max-w-[1400px] px-12 pt-[60px] pb-10">
                {/* Centered content block */}
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-[32px] font-display font-black text-white">
                        AIVEX <span className="text-white/60">STUDIOS</span>
                    </h2>
                    <p className="mt-4 max-w-[600px] text-base leading-relaxed text-[#999999]">
                        Data-driven digital marketing that transforms brands and drives measurable growth
                    </p>
                    <div className="mt-8 flex items-center space-x-4">
                        <SocialIcon href="https://www.instagram.com" icon={<Instagram size={20} />} />
                        <SocialIcon href="https://x.com" icon={<Twitter size={20} />} />
                        <SocialIcon href="https://www.linkedin.com" icon={<Linkedin size={20} />} />
                        <SocialIcon href="https://www.youtube.com" icon={<Youtube size={20} />} />
                    </div>
                </div>

                {/* Bottom bar with divider, button, and links */}
                <div className="mt-24">
                    <div className="relative border-t border-[#2A2A2A]">
                        {/* Back to top button positioned on the divider line */}
                        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                            <a
                                href="#top"
                                aria-label="Back to top"
                                className="flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#2A2A2A] bg-[#1a1a1a] transition-colors duration-300 hover:bg-white hover:text-black"
                            >
                                <ArrowUp size={24} />
                            </a>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-col items-center justify-between gap-y-6 md:flex-row">
                        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-wider text-[#808080] md:justify-start">
                            <FooterLink href="/pricing">PRICING</FooterLink>
                            <FooterLink href="/about">ABOUT US</FooterLink>
                            <FooterLink href="/contact">CONTACT</FooterLink>
                        </div>
                        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-wider text-[#808080] md:justify-end">
                            <FooterLink href="#">PRIVACY POLICY</FooterLink>
                            <FooterLink href="#">TERMS OF SERVICE</FooterLink>
                            <FooterLink href="#">© 2025 AIVEX STUDIOS</FooterLink>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}