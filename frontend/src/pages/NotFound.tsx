import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';

const NotFound: React.FC = () => {
  usePageTitle('Page not found — Neeraj Kumhar');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="animate-fade-in">
      <section className="container-editorial flex min-h-[70vh] flex-col justify-center py-20">
        <div className="grid grid-cols-12 gap-y-8 border-t border-[var(--rule-strong)] pt-8 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-8">
              <h1 className="display-lg">Page not found</h1>
              <p className="measure mt-5 text-[var(--text-soft)]">
                That address doesn&rsquo;t exist or may have moved.
              </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
        </div>
      </section>
    </div>
  );
};

export default NotFound;
