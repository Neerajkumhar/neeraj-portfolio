import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile, skills, experience, education } from '../data/profile';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';

const fields = [
  { label: 'Name', value: profile.name },
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { label: 'Location', value: profile.location },
  { label: 'Availability', value: profile.availability },
];

const About: React.FC = () => {
  usePageTitle('About ΓÇö Neeraj Kumhar');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <section className="container-editorial pt-5 sm:pt-8">
        <div className="grid grid-cols-12 items-center gap-y-5 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <h1 className="display-lg">About</h1>
              <p className="measure mt-4 text-[0.875rem] text-[var(--text-soft)]">{profile.summary}</p>
              <p className="measure mt-3 text-[0.875rem] text-[var(--text-soft)]">
                I care about the parts that are easy to get wrong: state that stays consistent when
                several people act at once, queries that stay fast as data grows, and builds that stay
                small as features land. The projects below are where that thinking shows up in running
                code.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <a href={profile.resume} download className="btn-primary">
                  <Icon icon={ArrowDownToLine} size="control" />
                  Download resume
                </a>
                <Link to="/contact" className="btn-ghost">
                  Get in touch
                  <Icon icon={ArrowRight} size="control" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <Reveal delay={120}>
              <div className="glass-panel overflow-hidden p-1.5">
                <img
                  src={profile.images.desk.src}
                  alt={profile.images.desk.alt}
                  width={profile.images.desk.width}
                  height={profile.images.desk.height}
                  decoding="async"
                  className="aspect-[3/2] w-full rounded-lg object-cover object-center"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-editorial section">
        <Reveal>
          <h2 className="display-lg">Details</h2>
          <dl className="glass-panel mt-5 grid gap-x-8 p-4 sm:grid-cols-2 sm:p-5">
            {fields.map((field) => (
              <div key={field.label} className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-3 py-2">
                <dt className="text-[0.8125rem] text-[var(--text-faint)]">{field.label}</dt>
                <dd className="break-words text-[0.8125rem]">
                  {field.href ? (
                    <a
                      href={field.href}
                      className="inline-block break-all py-2 transition-colors duration-150 hover:text-[var(--accent)]"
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
        </Reveal>
      </section>

      <section className="container-editorial section pt-0">
        <Reveal>
          <h2 className="display-lg">Technical focus</h2>
        </Reveal>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, index) => (
            <Reveal key={group.category} delay={index * 70}>
              <article className="glass-panel h-full p-4">
                <h3 className="text-[0.8125rem] font-semibold text-[var(--text)]">{group.category}</h3>
                <ul className="mt-3 space-y-1 text-[0.8125rem] text-[var(--text-soft)]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <Reveal>
          <h2 className="display-lg">Experience</h2>
        </Reveal>

        <div className="mt-5 grid gap-3">
          {experience.map((role) => (
            <Reveal key={`${role.company}-${role.title}`}>
              <article className="glass-panel grid grid-cols-12 gap-x-4 gap-y-3 p-4 sm:p-5">
                <div className="col-span-12 md:col-span-3">
                  <p className="text-[0.8125rem] text-[var(--text-soft)]">{role.period}</p>
                  <p className="mt-1 text-[0.75rem] text-[var(--text-faint)]">{role.location}</p>
                </div>
                <div className="col-span-12 md:col-span-9">
                  <h3 className="display-sm">{role.title}</h3>
                  <p className="mt-1 text-[0.8125rem] text-[var(--text-soft)]">{role.company}</p>
                  <p className="measure mt-2 text-[0.8125rem] text-[var(--text-soft)]">
                    {role.summary}
                  </p>
                  <ul className="mt-2 space-y-1 text-[0.8125rem] text-[var(--text-soft)]">
                    {role.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <Reveal>
          <h2 className="display-lg">Education</h2>
        </Reveal>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {education.map((entry) => (
            <Reveal key={entry.degree}>
              <article className="glass-panel h-full p-4 sm:p-5">
                <p className="text-[0.8125rem] text-[var(--text-soft)]">{entry.period}</p>
                <h3 className="display-sm mt-2">{entry.degree}</h3>
                <p className="mt-1 text-[0.8125rem] text-[var(--text-soft)]">
                  {entry.institution} &middot; {entry.location}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--rule)]">
        <div className="container-editorial section">
          <Reveal>
            <div className="glass-panel grid grid-cols-12 items-center gap-y-6 p-4 sm:p-6 lg:p-6">
              <div className="col-span-12 lg:col-span-7">
                <h2 className="display-lg">See the work</h2>
                <p className="statement mt-3 max-w-[24ch] text-[var(--text)]">
                  The repositories are the record.
                </p>
                <p className="measure mt-3 text-[var(--text-soft)]">
                  Case studies cover the real projects. Every public repository is pulled live from
                  GitHub. The contact page has direct channels to reach me.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <Link to="/projects" className="btn-primary">
                    Browse projects
                    <Icon icon={ArrowRight} size="control" />
                  </Link>
                  <Link to="/contact" className="btn-ghost">
                    Contact me
                  </Link>
                </div>
              </div>
              <div className="col-span-12 mt-5 grid gap-1.5 lg:col-span-4 lg:col-start-9 lg:mt-0">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[36px] items-center justify-between gap-3 border-t border-[var(--rule-strong)] pt-2 text-[0.8125rem] transition-colors duration-150 hover:text-[var(--accent)]"
                >
                  github.com/Neerajkumhar
                  <Icon icon={ArrowUpRight} size="control" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[36px] items-center justify-between gap-3 border-t border-[var(--rule)] pt-2 text-[0.8125rem] transition-colors duration-150 hover:text-[var(--accent)]"
                >
                  linkedin.com/in/neeraj-kumhar
                  <Icon icon={ArrowUpRight} size="control" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default About;