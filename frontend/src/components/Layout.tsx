import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Github,
  Linkedin,
  Code2,
  ArrowDownToLine,
  Mail,
} from 'lucide-react';
import LeetCodeStats from './LeetCodeStats';
import Icon from './Icon';
import { profile } from '../data/profile';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const main = document.querySelector('main');
    const footer = document.querySelector('footer');

    if (isMenuOpen) {
      main?.setAttribute('inert', '');
      footer?.setAttribute('inert', '');
      document.body.style.overflow = 'hidden';
      drawerRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    } else {
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      document.body.style.overflow = '';
    }

    return () => {
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  const linkClass = (isActive: boolean) =>
    `relative inline-flex min-h-[36px] items-center py-1.5 text-[0.75rem] transition-colors duration-150 ${
      isActive
        ? 'text-[var(--text)] after:absolute after:inset-x-1.5 after:bottom-1.5 after:h-[2px] after:bg-[var(--accent)]'
        : 'text-[var(--text-soft)] hover:text-[var(--text)]'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:border focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:px-3 focus:py-2 focus:text-[0.8125rem] focus:text-[var(--text)]"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-4 z-50">
        <div className="container-editorial">
          <div className="glass-pill flex min-h-[44px] items-center justify-between gap-2 px-3 sm:px-4">
            <Link
              to="/"
              className="group flex items-center gap-1.5 py-1.5 text-[var(--text)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--text)] text-[0.6875rem] font-semibold tracking-wide text-white">
                NK
              </span>
              <span className="hidden text-[0.8125rem] font-semibold tracking-[-0.02em] lg:inline">
                Neeraj Kumhar
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-1 lg:gap-2">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      aria-current={location.pathname === item.path ? 'page' : undefined}
                      className={linkClass(location.pathname === item.path)}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="hidden md:block">
                <LeetCodeStats />
              </div>
              <a
                href={profile.resume}
                download
                className="btn-primary hidden min-h-[36px] px-3 text-[0.75rem] sm:inline-flex"
              >
                Résumé
              </a>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => (isMenuOpen ? closeMenu() : setIsMenuOpen(true))}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text)] transition-colors duration-150 hover:text-[var(--accent)] md:hidden"
              >
                <Icon icon={isMenuOpen ? X : Menu} size="control" />
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div
              ref={drawerRef}
              id="mobile-menu"
              className="glass-panel absolute inset-x-4 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto p-3.5 md:hidden"
            >
              <nav aria-label="Mobile">
                <ul>
                  {navItems.map((item) => (
                    <li key={item.name} className="border-b border-[var(--rule)] last:border-0">
                      <Link
                        to={item.path}
                        aria-current={location.pathname === item.path ? 'page' : undefined}
                        className={`flex min-h-[40px] items-center text-[0.875rem] transition-colors duration-150 ${
                          location.pathname === item.path
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--text)] hover:text-[var(--accent)]'
                        }`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-3 flex flex-col gap-1.5">
                <LeetCodeStats />
                <a
                  href={profile.resume}
                  download
                  className="btn-ghost justify-start text-[0.8125rem]"
                >
                  <Icon icon={ArrowDownToLine} />
                  Download résumé
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-[0.8125rem] text-[var(--text-soft)] hover:text-[var(--accent)]"
                >
                  <Icon icon={Mail} />
                  Email
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex-1 pt-16 sm:pt-20 md:pt-24">
        {children}
      </main>

      <footer className="mt-auto border-t border-[var(--rule)]">
        <div className="container-editorial py-6 md:py-7">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Link
                to="/"
                className="display-sm inline-block transition-colors duration-150 hover:text-[var(--accent)]"
              >
                Neeraj Kumhar
              </Link>
              <p className="mt-2 text-[0.8125rem] text-[var(--text-soft)]">
                Full-stack developer. {profile.location}. {profile.availability}.
              </p>
            </div>

            <div className="flex flex-col gap-2 md:items-end">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-[0.8125rem] text-[var(--text)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                <Icon icon={Mail} />
                {profile.email}
              </a>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {[
                  { label: 'GitHub', href: profile.links.github, icon: Github, external: true },
                  { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin, external: true },
                  { label: 'LeetCode', href: profile.links.leetcode, icon: Code2, external: true },
                  { label: 'Résumé', href: profile.resume, icon: ArrowDownToLine, external: false },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : { download: true })}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-[0.8125rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
                  >
                    <Icon icon={link.icon} />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-1.5 border-t border-[var(--rule)] pt-3 sm:flex-row">
            <p className="text-[0.75rem] text-[var(--text-faint)]">
              &copy; {new Date().getFullYear()} Neeraj Kumhar
            </p>
            <p className="text-[0.75rem] text-[var(--text-faint)]">
              Built with React &amp; Vite
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
