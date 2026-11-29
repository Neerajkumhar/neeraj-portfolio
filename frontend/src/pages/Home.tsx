import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ArrowDownToLine, Github, Linkedin, Mail } from 'lucide-react';
import { profile, stats, capabilities, featuredProjects } from '../data/profile';
import { getPostsByDate } from '../data/blog';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';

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
    <div>
      <section className="container-editorial pt-8 sm:pt-14">
        <div className="grid grid-cols-12 items-center gap-y-12 lg:gap-x-14">
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <p className="text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-[var(--text-faint)]">
                {profile.title} &middot; {profile.location}
              </p>
              <h1 className="display-xl mt-5">Neeraj Kumhar</h1>
              <p className="statement mt-7 max-w-[26ch] text-[var(--text)]">
                I build the parts of a product that have to hold up under real load.
              </p>
              <p className="measure mt-6 text-[1rem] text-[var(--text-soft)]">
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
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <Reveal delay={120}>
              <div className="glass-panel mx-auto max-w-md overflow-hidden p-2 sm:max-w-sm lg:max-w-none">
                <img
                  src={profile.images.portrait.src}
                  alt={profile.images.portrait.alt}
                  width={profile.images.portrait.width}
                  height={profile.images.portrait.height}
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-[20px] object-cover object-center"
                />
              </div>
              <p className="mt-3 text-center text-[0.75rem] text-[var(--text-faint)]">
                {profile.name} &middot; {profile.location}
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <dl className="glass-panel mt-12 grid grid-cols-2 gap-x-6 gap-y-6 px-6 py-7 sm:grid-cols-4 sm:px-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="display-md tabular-nums">{stat.value}</dt>
                <dd className="mt-1 text-[0.8125rem] text-[var(--text-soft)]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="container-editorial section">
        <Reveal>
          <h2 className="display-lg max-w-3xl">What I work on.</h2>
          <p className="measure mt-5 text-[var(--text-soft)]">
            The work sits where architecture meets the user: live data moving between people,
            catalogues that stay fast as they grow, and the milliseconds that decide whether a product
            feels solid.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 80}>
              <article className="glass-panel h-full p-6 sm:p-7">
                <h3 className="display-sm">{capability.title}</h3>
                <p className="mt-4 text-[0.875rem] leading-relaxed text-[var(--text-soft)]">
                  {capability.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display-lg">Selected projects</h2>
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              All projects
              <Icon icon={ArrowRight} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {featuredProjects.slice(0, 3).map((project, index) => (
            <Reveal key={project.name} delay={index * 80}>
              <article className="glass-panel flex h-full flex-col p-6 sm:p-7">
                <h3 className="display-sm">{project.name}</h3>
                <p className="mt-1.5 text-[0.875rem] text-[var(--text-soft)]">{project.type}</p>
                <p className="mt-5 flex-1 text-[0.9375rem] text-[var(--text)]">
                  {project.outcomes.join(' ')}
                </p>
                <p className="mt-5 border-t border-[var(--rule)] pt-4 text-[0.75rem] text-[var(--text-faint)]">
                  {project.stack.join(' · ')}
                </p>
              </article>
            </Reveal>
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
          <Reveal>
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
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {latestPosts.map((post) => (
              <Reveal key={post.id}>
                <article className="glass-panel h-full p-6 sm:p-7">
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
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-[var(--rule)]">
        <div className="container-editorial section">
          <Reveal>
            <div className="glass-panel grid grid-cols-12 items-center gap-y-10 p-7 sm:p-10 lg:p-12">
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
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
