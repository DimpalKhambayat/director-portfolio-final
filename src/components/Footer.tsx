import type { CSSProperties } from 'react';
import { INCUBATION_CENTER_URL } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#vision', label: 'Leadership Vision' },
  { href: '#journey', label: 'Journey' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Footer() {
  const { ref, visible } = useReveal(0.1);

  return (
    <footer className="bg-[#071221] text-[#CFD8E3] border-t border-[#FAF8F3]/10">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-10 py-12 sm:py-14 reveal-section ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Director's Name, Institutional Details, and Navigation Links */}
        <div
          className="reveal-item flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-9 border-b border-[#FAF8F3]/12"
          style={{ '--stagger-delay': '0ms' } as CSSProperties}
        >
          <div>
            <a
              href="#home"
              className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#FAF8F3] hover:text-[#DFC896] transition-colors duration-200"
            >
              Dr. Arjun Malhotra
            </a>
            <p className="mt-1.5 text-xs sm:text-[13px] text-[#CFD8E3]">
              Nalanda Institute of Governance &amp; Applied Research · Bengaluru
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2.5 text-xs sm:text-[13px]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-0.5 text-[#CFD8E3] hover:text-[#DFC896] transition-colors duration-200 whitespace-nowrap"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="nav-underline absolute left-0 right-0 bottom-0 h-px bg-[#DFC896]"
                />
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Copyright & Official Incubation Center Credit */}
        <div
          className="reveal-item pt-8 flex flex-col items-center text-center gap-4"
          style={{ '--stagger-delay': '120ms' } as CSSProperties}
        >
          <p className="text-xs sm:text-[13px] text-[#A5B4C7]">
            © 2026 Dr. Arjun Malhotra (Fictional Illustrative Profile). All rights reserved.
          </p>

          <a
            href={INCUBATION_CENTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="card-lift inline-flex items-center justify-center text-center max-w-full rounded-full bg-[#0B192C] border border-[#FAF8F3]/15 px-5 py-2.5 text-xs sm:text-[13px] font-medium text-[#DFC896] hover:border-[#C5A467]/55 hover:text-[#FAF8F3] transition-colors duration-200"
          >
            Designed by Incubation Center, DYPCOEI
          </a>
        </div>
      </div>
    </footer>
  );
}
