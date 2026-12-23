import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_META } from '../data/site';

interface NavbarProps {
  activeSection?: string;
  onNavigateSection?: (id: string) => void;
}

export default function Navbar({ activeSection = 'home', onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled ? 'bg-[#0D0C0E]/88 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-16 py-4 border-b border-[#BDBABA]/20"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-serif text-[26px] tracking-[0.08em] text-[#F3EDE2] hover:text-[#C8A97E] transition-colors"
        >
          {SITE_META.brand}
        </a>

        <ul className="hidden md:flex items-center gap-7 lg:gap-11 text-[13px] tracking-[0.04em]">
          {SITE_META.navLinks.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive ? 'text-[#F3EDE2]' : 'text-[#BDBABA] hover:text-[#F3EDE2]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C8A97E]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={SITE_META.links.resume}
            target={
              SITE_META.links.resume.startsWith('http') || SITE_META.links.resume.startsWith('/')
                ? '_blank'
                : undefined
            }
            rel="noreferrer noopener"
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#F3EDE2]/40 px-5 py-2 text-[12px] tracking-[0.08em] uppercase text-[#F3EDE2] hover:border-[#C8A97E] hover:bg-[#C8A97E]/12 transition-colors duration-200"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#BDBABA]/25 text-[#F3EDE2] hover:border-[#C8A97E]"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-b border-[#BDBABA]/20 bg-[#0D0C0E]/96 backdrop-blur-lg px-5 py-5">
          <ul className="flex flex-col gap-4 text-sm tracking-[0.06em]">
            {SITE_META.navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className="block py-1 text-[#BDBABA] hover:text-[#F3EDE2]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-[#BDBABA]/15">
              <a
                href={SITE_META.links.resume}
                target={
                  SITE_META.links.resume.startsWith('http') || SITE_META.links.resume.startsWith('/')
                    ? '_blank'
                    : undefined
                }
                rel="noreferrer noopener"
                className="inline-flex items-center justify-center rounded-full border border-[#F3EDE2]/40 px-5 py-2 text-xs tracking-[0.1em] uppercase text-[#F3EDE2]"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
