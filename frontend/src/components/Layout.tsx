import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Sun,
  Moon,
  Github,
  Linkedin,
  Code2,
  ArrowDownToLine,
  Mail,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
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
  const { theme, toggleTheme } = useTheme();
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
    `relative inline-flex min-h-[44px] items-center py-2 text-[0.875rem] transition-colors duration-150 ${
      isActive
        ? 'text-[var(--text)] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-[var(--accent)]'
        : 'text-[var(--text-soft)] hover:text-[var(--text)]'
    }`;

  const themeButton =
    'flex h-11 w-11 items-center justify-center border border-[var(--rule-strong)] text-[var(--text-soft)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]';

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-[var(--accent)] focus:bg-[var(--bg)] focus:px-4 focus:py-3 focus:text-sm focus:text-[var(--text)]"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--rule)] bg-[var(--bg)]">
        <div className="container-editorial">
          <div className="flex h-[68px] items-center justify-between">
            <Link
              to="/"
              className="group flex items-center gap-3 py-3 text-[var(--text)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              <span className="text-[0.75rem] font-semibold tracking-wide text-[var(--text-faint)]">NK</span>
              <span className="font-display text-[1.35rem] leading-none tracking-tight">
                Neeraj Kumhar
              </span>
            </Link>

            <div className="hidden items-center gap-7 md:flex">
              <nav aria-label="Primary">
                <ul className="flex items-center gap-6">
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

              <LeetCodeStats />

              <button
                type="button"
                onClick={toggleTheme}
                className={themeButton}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              >
                {theme === 'light' ? (
                  <Icon icon={Moon} size="control" />
                ) : (
                  <Icon icon={Sun} size="control" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={toggleTheme}
                className={themeButton}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              >
                {theme === 'light' ? (
                  <Icon icon={Moon} size="control" />
                ) : (
                  <Icon icon={Sun} size="control" />
                )}
              </button>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => (isMenuOpen ? closeMenu() : setIsMenuOpen(true))}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                className={themeButton}
              >
                {isMenuOpen ? (
                  <Icon icon={X} size="control" />
                ) : (
                  <Icon icon={Menu} size="control" />
                )}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div
            ref={drawerRef}
            id="mobile-menu"
            className="absolute inset-x-0 top-full h-[calc(100vh-68px)] overflow-y-auto border-t border-[var(--rule)] bg-[var(--bg)] md:hidden"
          >
            <div className="container-editorial py-8">
              <nav aria-label="Mobile">
                <ul>
                  {navItems.map((item) => (
                    <li key={item.name} className="border-b border-[var(--rule)]">
                      <Link
                        to={item.path}
                        aria-current={location.pathname === item.path ? 'page' : undefined}
                        className={`flex items-center py-4 text-[1.0625rem] transition-colors duration-150 ${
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

              <div className="mt-8 flex items-center justify-between">
                <LeetCodeStats />
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] hover:text-[var(--accent)]"
                >
                  <Icon icon={Mail} />
                  Email
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="main" tabIndex={-1} className="flex-1 pt-[68px]">{children}</main>

      <footer className="border-t border-[var(--rule)]">
        <div className="container-editorial py-12 md:py-16">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <Link
                to="/"
                className="font-display text-3xl leading-none tracking-tight transition-colors duration-150 hover:text-[var(--accent)] md:text-4xl"
              >
                Neeraj Kumhar
              </Link>
              <p className="mt-3 text-[0.875rem] text-[var(--text-soft)]">
                Full-stack developer. {profile.location}. {profile.availability}.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:items-end">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] text-[var(--text)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                <Icon icon={Mail} />
                {profile.email}
              </a>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {[
                  { label: 'GitHub', href: profile.links.github, icon: Github, external: true },
                  { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin, external: true },
                  { label: 'LeetCode', href: profile.links.leetcode, icon: Code2, external: true },
                  { label: 'Resume', href: profile.resume, icon: ArrowDownToLine, external: false },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : { download: true })}
                    className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
                  >
                    <Icon icon={link.icon} />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[var(--rule)] pt-5 sm:flex-row">
            <p className="text-[0.8125rem] text-[var(--text-faint)]">
              &copy; {new Date().getFullYear()} Neeraj Kumhar
            </p>
            <p className="text-[0.8125rem] text-[var(--text-faint)]">
              Built with React &amp; Vite
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
