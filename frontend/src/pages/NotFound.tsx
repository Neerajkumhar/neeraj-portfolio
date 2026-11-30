import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';

const NotFound: React.FC = () => {
  usePageTitle('Page not found — Neeraj Kumhar');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <section className="container-editorial flex min-h-[60vh] flex-col justify-center py-8">
        <Reveal>
          <div className="glass-panel mx-auto max-w-xl p-5 text-center sm:p-6">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-[var(--text-faint)]">
              404
            </p>
            <h1 className="display-lg mt-3">Page not found</h1>
            <p className="measure mx-auto mt-3 text-[var(--text-soft)]">
              That address doesn&rsquo;t exist or may have moved.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <Link to="/" className="btn-primary">
                <Icon icon={ArrowLeft} size="control" />
                Back home
              </Link>
              <Link to="/projects" className="btn-ghost">
                See projects
                <Icon icon={ArrowUpRight} size="control" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default NotFound;
