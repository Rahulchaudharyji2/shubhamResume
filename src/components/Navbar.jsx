import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const ids = navLinks.map((link) => link.href.replace('#', ''));
      const offset = window.scrollY + 140;

      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top + window.scrollY <= offset) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.pushState(null, '', href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FBFBF9]/90 backdrop-blur-md border-b border-[#E8E8E2] py-3 shadow-xs'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 font-mono font-bold text-base sm:text-lg text-[#121316] tracking-tight group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 rounded-md p-1"
          >
            <span className="w-2 h-2 rounded-full bg-lime-500 group-hover:scale-125 transition-transform" />
            <span>{profile.name}</span>
            <span className="text-[#8E8F94] font-normal text-xs font-sans hidden sm:inline">
              / CSE
            </span>
          </a>

          <nav
            className="hidden md:flex items-center gap-1 bg-[#F1F1ED]/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#E2E2DC]"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 ${
                    isActive
                      ? 'bg-[#121316] text-[#FBFBF9] shadow-xs'
                      : 'text-[#55565B] hover:text-[#121316] hover:bg-[#E7E7E2]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1 text-[#6C6D73]">
              <a
                href={`mailto:${profile.email}`}
                className="p-2 rounded-lg hover:text-[#121316] hover:bg-[#EFEFEA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600"
                aria-label="Send Email"
                title={profile.email}
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="p-2 rounded-lg hover:text-[#121316] hover:bg-[#EFEFEA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600"
                aria-label="Call Phone"
                title={profile.phone}
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[#121316] text-[#FBFBF9] hover:bg-[#27282D] transition-all shadow-xs group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#121316] text-white"
            >
              Talk
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-[#121316] hover:bg-[#EFEFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600"
              aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#FBFBF9] border-b border-[#E8E8E2] px-4 pt-3 pb-6 shadow-lg">
          <nav className="flex flex-col gap-1 mb-4" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#121316] text-white font-semibold'
                      : 'text-[#4A4B50] hover:bg-[#EFEFEA] hover:text-[#121316]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-[#EAEAE5] flex items-center justify-between">
            <span className="text-xs text-[#71717A] font-mono">Direct contact:</span>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="p-2 rounded-lg bg-[#EFEFEA] text-[#121316]"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="p-2 rounded-lg bg-[#EFEFEA] text-[#121316]"
                aria-label="Call Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
