import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ArrowDownToLine, Github, Linkedin, Mail } from 'lucide-react';
import { profile, stats, capabilities, featuredProjects } from '../data/profile';
import { getPostsByDate } from '../data/blog';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

const socials = [
  { href: profile.links.github, label: 'GitHub', icon: Github, external: true },
  { href: profile.links.linkedin, label: 'LinkedIn', icon: Linkedin, external: true },
  { href: `mailto:${profile.email}`, label: 'Email', icon: Mail, external: false },
];

const Home: React.FC = () => {
  usePageTitle('Neeraj Kumhar — Full-Stack Developer');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const latestPosts = getPostsByDate().slice(0, 2);

  return (
    <div className="animate-fade-in">
      <section className="container-editorial pt-14 sm:pt-20">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-12">
          <div className="col-span-12 flex flex-col justify-center lg:col-span-8">
            <h1 className="display-xl">Neeraj Kumhar</h1>
            <p className="mt-5 text-[1.0625rem] text-[var(--text-soft)] sm:text-[1.15rem]">
              Full-stack developer &middot; Jodhpur, India
            </p>

            <p className="statement mt-8 max-w-[30ch] text-[var(--text)]">
              I build the parts of a product that have to hold up under real load.
            </p>

            <p className="measure mt-6 text-[var(--text-soft)]">
              Production web applications in the MERN and Next.js ecosystems &mdash; real-time
              systems, multi-vendor commerce, and the performance work that keeps them fast. Three
              years in, currently available for remote and freelance work.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/projects" className="btn-primary">
                View projects
                <Icon icon={ArrowRight} size="control" />
              </Link>
              <a href={profile.resume} download className="btn-ghost">
                <Icon icon={ArrowDownToLine} size="control" />
                Download resume
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
                >
                  <Icon icon={social.icon} />
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="col-span-8 sm:col-span-6 lg:col-span-3 lg:col-start-10">
            <div className="relative">
              {/* A hairline circle centred on the portrait's top-right, cropped by
                  the image edge. One geometric mark, tied to the grid by the
                  same 1px rule used everywhere else. Decorative, so hidden from
                  assistive tech and pointer events. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-3 hidden h-20 w-20 rounded-full border border-[var(--rule-strong)] lg:block"
              />
              <img
                src={profile.images.portrait.src}
                alt={profile.images.portrait.alt}
                width={profile.images.portrait.width}
                height={profile.images.portrait.height}
                decoding="async"
                className="relative aspect-[4/5] w-full border border-[var(--rule)] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-editorial mt-12 sm:mt-16">
        <dl className="flex flex-wrap gap-x-10 gap-y-4 border-y border-[var(--rule)] py-5">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2.5">
              <dt className="font-display text-2xl leading-none">{stat.value}</dt>
              <dd className="text-[0.875rem] text-[var(--text-soft)]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-editorial section">
        <h2 className="display-lg max-w-3xl">What I work on.</h2>
        <p className="measure mt-5 text-[var(--text-soft)]">
          The work sits where architecture meets the user: live data moving between people,
          catalogues that stay fast as they grow, and the milliseconds that decide whether a product
          feels solid.
        </p>

        <div className="mt-10 border-b border-[var(--rule)]">
          {capabilities.map((capability) => (
            <article
              key={capability.title}
              className="grid grid-cols-12 gap-x-6 gap-y-3 border-t border-[var(--rule)] py-7"
            >
              <h3 className="display-sm col-span-12 md:col-span-4">{capability.title}</h3>
              <p className="col-span-12 text-[0.875rem] text-[var(--text-soft)] md:col-span-8">
                {capability.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          {/* Section transition: a short rule that steps into a square, the
              same 1px hairline as the ledger. Marks where the selected-work
              block begins without a label or a divider band. */}
          <div>
            <span aria-hidden="true" className="flex items-center gap-2">
              <span className="block h-px w-10 bg-[var(--rule-strong)]" />
              <span className="block h-1.5 w-1.5 border border-[var(--rule-strong)]" />
            </span>
            <h2 className="display-lg mt-4">Selected projects</h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            All projects
            <Icon icon={ArrowRight} />
          </Link>
        </div>

        <div className="mt-10 border-b border-[var(--rule)]">
          {featuredProjects.slice(0, 3).map((project) => (
            <article
              key={project.name}
              className="grid grid-cols-12 gap-x-6 gap-y-3 border-t border-[var(--rule)] py-7"
            >
              <div className="col-span-12 md:col-span-4">
                <h3 className="display-sm">{project.name}</h3>
                <p className="mt-1.5 text-[0.875rem] text-[var(--text-soft)]">{project.type}</p>
              </div>
              <div className="col-span-12 md:col-span-8">
                <p className="max-w-[62ch] text-[0.9375rem]">{project.outcomes.join(' ')}</p>
                <p className="mt-3 text-[0.75rem] text-[var(--text-faint)]">
                  {project.stack.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>

          <p className="mt-5 text-[0.875rem] text-[var(--text-soft)]">
            Full write-ups for the case studies below are on the{' '}
            <Link
              to="/projects"
              className="text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
            >
              projects page
            </Link>
            .
          </p>
      </section>

      {latestPosts.length > 0 && (
        <section className="container-editorial section pt-0">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display-lg">Writing</h2>
            <Link
              to="/blog"
              className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              All articles
              <Icon icon={ArrowRight} />
            </Link>
          </div>

          <div className="mt-10 grid gap-px border-y border-[var(--rule)] bg-[var(--rule)] md:grid-cols-2">
            {latestPosts.map((post) => (
              <article key={post.id} className="bg-[var(--bg)] py-7 md:px-8 md:first:pl-0">
                <p className="text-[0.8125rem] text-[var(--text-faint)]">
                  {formatDate(post.date)} &middot; {post.readTime} min read
                </p>
                <h3 className="display-sm mt-3">
                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-block py-2.5 transition-colors duration-150 hover:text-[var(--accent)]"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[0.875rem] text-[var(--text-soft)]">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-[var(--rule)] bg-[var(--bg-sunken)]">
        <div className="container-editorial section">
          <div className="grid grid-cols-12 items-center gap-y-10">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="display-lg">Have something that needs shipping?</h2>
              <p className="measure mt-5 text-[var(--text-soft)]">
                I&rsquo;m open to remote roles and freelance projects. Email is the fastest way to
                reach me, and I reply to everything.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  Start a conversation
                  <Icon icon={ArrowUpRight} size="control" />
                </a>
                <Link to="/contact" className="btn-ghost">
                  Contact page
                </Link>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] text-[var(--text)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                <Icon icon={Mail} />
                {profile.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
