import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useStudioStore } from '../hooks/useScrollStore';
import { useSmoothScroll } from './SmoothScrollProvider';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const triggerEnquiryFocus = useStudioStore((s) => s.triggerEnquiryFocus);
  const { scrollTo, handleAnchorClick } = useSmoothScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const onMobileNavigate = (href: string) => {
    setMobileMenuOpen(false);
    scrollTo(href, href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-4 pointer-events-none">
      <div className="max-w-360 mx-auto flex items-center justify-between gap-4">
        {/* Brand Wordmark: InteriorScoop with terracotta/copper accent on Scoop */}
        <a
          href="#hero"
          onClick={(e) => {
            setMobileMenuOpen(false);
            handleAnchorClick(e, '#hero');
          }}
          className="pointer-events-auto flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F6F4F0]/92 backdrop-blur-md hairline-border shadow-xs hover:border-[#1C1B19]/30 transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-[#8E5438]" />
          <span className="font-serif-display text-xl sm:text-2xl tracking-tight text-[#1C1B19] leading-none">
            Interior<span className="text-[#8E5438]">Scoop</span>
          </span>
        </a>

        {/* Desktop Architectural Navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex pointer-events-auto items-center gap-1 px-2 py-1.5 rounded-full bg-[#F6F4F0]/92 backdrop-blur-md hairline-border shadow-xs"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="px-4 py-1.5 rounded-full text-xs font-medium text-[#1C1B19]/75 hover:text-[#1C1B19] hover:bg-[#EFEAE2] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => {
              setMobileMenuOpen(false);
              triggerEnquiryFocus();
              handleAnchorClick(e, '#contact');
            }}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B231D] text-[#FAF7F2] text-xs font-medium tracking-wide hover:bg-[#8E5438] transition-colors shadow-xs"
          >
            <span>Book a Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 rounded-full bg-[#F6F4F0]/92 backdrop-blur-md hairline-border flex items-center justify-center text-[#1C1B19] cursor-pointer shadow-xs"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden pointer-events-auto max-w-360 mx-auto mt-2 p-2 rounded-3xl bg-[#F6F4F0]/96 backdrop-blur-md hairline-border shadow-md flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onMobileNavigate(link.href);
              }}
              className="px-4 py-2.5 rounded-full text-sm font-medium text-[#1C1B19] hover:bg-[#EFEAE2] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
