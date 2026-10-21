import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile, skills, experience, education } from '../data/profile';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';

const fields = [
  { label: 'Name', value: profile.name },
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { label: 'Location', value: profile.location },
  { label: 'Availability', value: profile.availability },
];

const About: React.FC = () => {
  usePageTitle('About — Neeraj Kumhar');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="animate-fade-in">
      <section className="container-editorial pt-10 sm:pt-14">
        <div className="grid grid-cols-12 gap-y-10 pt-2 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-7">
            <h1 className="display-lg">About</h1>
            <p className="measure mt-6 text-[var(--text-soft)]">{profile.summary}</p>
            <p className="measure mt-4 text-[var(--text-soft)]">
              I care about the parts that are easy to get wrong: state that stays consistent when
              several people act at once, queries that stay fast as data grows, and builds that stay
              small as features land. The projects below are where that thinking shows up in running
              code.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={profile.resume} download className="btn-primary">
                <Icon icon={ArrowDownToLine} size="control" />
                Download resume
              </a>
              <Link to="/contact" className="btn-ghost">
                Get in touch
                <Icon icon={ArrowRight} size="control" />
              </Link>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <img
              src={profile.images.about.src}
              alt={profile.images.about.alt}
              width={profile.images.about.width}
              height={profile.images.about.height}
              decoding="async"
              className="aspect-[3/2] w-full border border-[var(--rule)] object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="container-editorial section">
        <h2 className="display-lg">Details</h2>
        <dl className="mt-8 grid border-b border-[var(--rule)] sm:grid-cols-2 sm:gap-x-12">
          {fields.map((field) => (
            <div
              key={field.label}
              className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-4 border-t border-[var(--rule)] py-4"
            >
              <dt className="text-[0.875rem] text-[var(--text-faint)]">{field.label}</dt>
              <dd className="break-words text-[0.9375rem]">
                {field.href ? (
                  <a
                    href={field.href}
                    className="inline-block break-all py-2.5 transition-colors duration-150 hover:text-[var(--accent)]"
                  >
                    {field.value}
                  </a>
                ) : (
                  field.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-editorial section pt-0">
        <h2 className="display-lg">Technical focus</h2>

        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-[0.875rem] font-semibold">{group.category}</h3>
              <ul className="mt-2.5 space-y-1 text-[0.875rem] text-[var(--text-soft)]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <h2 className="display-lg">Education</h2>

        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-[0.875rem] font-semibold">{group.category}</h3>
              <ul className="mt-2.5 space-y-1 text-[0.875rem] text-[var(--text-soft)]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <h2 className="display-lg">Experience</h2>

        <div className="mt-8 border-b border-[var(--rule)]">
          {experience.map((role) => (
            <article
              key={`${role.company}-${role.title}`}
              className="grid grid-cols-12 gap-x-6 gap-y-3 border-t border-[var(--rule)] py-7"
            >
              <div className="col-span-12 md:col-span-3">
                <p className="text-[0.875rem] text-[var(--text-soft)]">{role.period}</p>
                <p className="mt-1 text-[0.8125rem] text-[var(--text-faint)]">{role.location}</p>
              </div>
              <div className="col-span-12 md:col-span-9">
                <h3 className="display-sm">{role.title}</h3>
                <p className="mt-1 text-[0.875rem] text-[var(--text-soft)]">{role.company}</p>
                <p className="measure mt-3 text-[0.9375rem] text-[var(--text-soft)]">
                  {role.summary}
                </p>
                <ul className="mt-3 space-y-1 text-[0.9375rem] text-[var(--text-soft)]">
                  {role.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <h2 className="display-lg">Education</h2>

        <div className="mt-8 border-b border-[var(--rule)]">
          {education.map((entry) => (
            <article
              key={entry.degree}
              className="grid grid-cols-12 gap-x-6 gap-y-2 border-t border-[var(--rule)] py-6"
            >
              <p className="col-span-12 text-[0.875rem] text-[var(--text-soft)] md:col-span-3">
                {entry.period}
              </p>
              <div className="col-span-12 md:col-span-9">
                <h3 className="display-sm">{entry.degree}</h3>
                <p className="mt-1 text-[0.875rem] text-[var(--text-soft)]">
                  {entry.institution} &middot; {entry.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <img
          src={profile.images.desk.src}
          alt={profile.images.desk.alt}
          width={profile.images.desk.width}
          height={profile.images.desk.height}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] w-full border border-[var(--rule)] object-cover object-center"
        />
      </section>

      <section className="border-t border-[var(--rule)] bg-[var(--bg-sunken)]">
        <div className="container-editorial section">
          <div className="grid grid-cols-12 items-center gap-y-10">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="display-lg">See the work</h2>
              <p className="statement mt-4 max-w-[24ch] text-[var(--text)]">
                The repositories are the record.
              </p>
              <p className="measure mt-5 text-[var(--text-soft)]">
                Case studies cover the real projects. Every public repository is pulled live from
                GitHub. The contact page has direct channels to reach me.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/projects" className="btn-primary">
                  Browse projects
                  <Icon icon={ArrowRight} size="control" />
                </Link>
                <Link to="/contact" className="btn-ghost">
                  Contact me
                </Link>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between gap-4 border-t border-[var(--rule-strong)] text-[0.9375rem] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                github.com/Neerajkumhar
                <Icon icon={ArrowUpRight} size="control" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between gap-4 border-t border-[var(--rule)] text-[0.9375rem] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                linkedin.com/in/neeraj-kumhar
                <Icon icon={ArrowUpRight} size="control" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
