import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Star, GitFork, ExternalLink, ArrowRight } from 'lucide-react';
import {
  getLanguageColor,
  getLanguages,
  formatRelativeDate,
  findMatchingRepo,
  GITHUB_USERNAME,
  Project,
} from '../utils/github';
import { useGithubRepos } from '../hooks/useGithubRepos';
import { usePageTitle } from '../hooks/usePageTitle';
import { featuredProjects, FeaturedProject } from '../data/profile';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';

const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

const CaseStudy: React.FC<{ project: FeaturedProject; repos: Project[] }> = ({
  project,
  repos,
}) => {
  const repo = findMatchingRepo(project.repoAliases, repos);

  return (
    <article className="glass-panel p-6 sm:p-8">
      <div className="grid grid-cols-12 gap-x-8 gap-y-6">
        <header className="col-span-12 md:col-span-4">
          <h3 className="display-sm">{project.name}</h3>
          <p className="mt-1.5 text-[0.875rem] text-[var(--text-soft)]">{project.type}</p>
          <p className="mt-4 text-[0.75rem] leading-relaxed text-[var(--text-faint)]">
            {project.stack.join(' · ')}
          </p>
        </header>

        <div className="col-span-12 md:col-span-8">
          <dl className="space-y-5">
            <div>
              <dt className="text-[0.8125rem] text-[var(--text-faint)]">Problem</dt>
              <dd className="measure mt-1 text-[0.9375rem] text-[var(--text-soft)]">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="text-[0.8125rem] text-[var(--text-faint)]">My part</dt>
              <dd className="measure mt-1 text-[0.9375rem] text-[var(--text-soft)]">
                {project.contribution}
              </dd>
            </div>
            <div>
              <dt className="text-[0.8125rem] text-[var(--text-faint)]">Technical decisions</dt>
              <dd className="mt-2">
                <ul className="space-y-2 text-[0.9375rem] text-[var(--text-soft)]">
                  {project.decisions.map((decision) => (
                    <li key={decision} className="measure">
                      {decision}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="text-[0.8125rem] text-[var(--text-faint)]">Outcome</dt>
              <dd className="mt-2">
                <ul className="space-y-2 text-[0.9375rem]">
                  {project.outcomes.map((outcome) => (
                    <li key={outcome} className="measure">
                      {outcome}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            {repo ? (
              <a
                href={repo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
              >
                Source on GitHub
                <Icon icon={ArrowUpRight} />
              </a>
            ) : (
              <a
                href={PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                More on GitHub
                <Icon icon={ArrowUpRight} />
              </a>
            )}
            {repo?.demoUrl && (
              <a
                href={repo.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
              >
                Live demo
                <Icon icon={ExternalLink} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

const RepoRow: React.FC<{ project: Project }> = ({ project }) => {
  const color = getLanguageColor(project.language);

  return (
    <article className="glass-panel p-6 sm:p-7">
      <div className="grid grid-cols-12 gap-x-6 gap-y-2">
        <div className="col-span-12 md:col-span-5">
          <h3 className="display-sm">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="break-words transition-colors duration-150 hover:text-[var(--accent)]"
            >
              {project.title}
            </a>
          </h3>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] text-[var(--text-faint)]">
            {project.language !== 'Other' && (
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
                {project.language}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Icon icon={Star} />
              {project.stars}
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon icon={GitFork} />
              {project.forks}
            </span>
            <span>{formatRelativeDate(project.updatedAt)}</span>
          </p>
        </div>

        <p className="col-span-12 text-[0.9375rem] text-[var(--text-soft)] md:col-span-7">
          {project.description}
        </p>

        {project.demoUrl && (
          <p className="col-span-12">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
            >
              Live demo
              <Icon icon={ExternalLink} />
            </a>
          </p>
        )}
      </div>
    </article>
  );
};

const Projects: React.FC = () => {
  usePageTitle('Projects — Neeraj Kumhar');
  const { repos, loading, error, retry } = useGithubRepos();
  const [selectedLanguage, setSelectedLanguage] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const languages = useMemo(() => getLanguages(repos), [repos]);

  useEffect(() => {
    if (selectedLanguage !== 'All' && !languages.includes(selectedLanguage)) {
      setSelectedLanguage('All');
    }
  }, [languages, selectedLanguage]);

  const filteredRepos = useMemo(
    () =>
      selectedLanguage === 'All'
        ? repos
        : repos.filter((repo) => repo.language === selectedLanguage),
    [repos, selectedLanguage],
  );

  const filterOptions = ['All', ...languages];

  return (
    <div>
      <section className="container-editorial pt-8 sm:pt-14">
        <h1 className="display-lg">Projects</h1>
        <p className="measure mt-5 text-[1rem] text-[var(--text-soft)]">
          Case studies &mdash; what the problem was, what I built, and the engineering decisions.
          Below them, every public repository, pulled live from GitHub.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            github.com/{GITHUB_USERNAME}
            <Icon icon={ArrowUpRight} />
          </a>
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <h2 className="display-md">Case studies</h2>
        <div className="mt-8 grid gap-4">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.name} delay={Math.min(index * 50, 150)}>
              <CaseStudy project={project} repos={repos} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-editorial section pt-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display-md">All repositories</h2>
          <span className="text-[0.8125rem] text-[var(--text-faint)]">
            {loading
              ? 'Loading from GitHub'
              : error
                ? 'Feed unavailable'
                : `${repos.length} repositor${repos.length === 1 ? 'y' : 'ies'}`}
          </span>
        </div>

        {!loading && !error && repos.length > 0 && (
          <div className="glass-pill mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 p-2">
            <div className="hidden flex-wrap items-center gap-1 sm:flex">
              {filterOptions.map((language) => (
                <button
                  key={language}
                  type="button"
                  onClick={() => setSelectedLanguage(language)}
                  aria-pressed={selectedLanguage === language}
                  className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 text-[0.8125rem] transition-colors duration-150 ${
                    selectedLanguage === language
                      ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                      : 'text-[var(--text-soft)] hover:text-[var(--text)]'
                  }`}
                >
                  {language}
                </button>
              ))}
            </div>

            <label className="sm:hidden">
              <span className="sr-only">Filter repositories by language</span>
              <select
                value={selectedLanguage}
                onChange={(event) => setSelectedLanguage(event.target.value)}
                className="field min-h-[44px] w-auto py-2 text-[0.8125rem]"
              >
                {filterOptions.map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
            </label>

            <span className="px-2 text-[0.8125rem] text-[var(--text-faint)] sm:ml-auto">
              {filteredRepos.length} shown
            </span>
          </div>
        )}

        <div className="mt-4 grid gap-4">
          {loading && (
            <div aria-label="Loading repositories" role="status" className="glass-panel p-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="grid min-h-[88px] grid-cols-12 gap-x-6 border-t border-[var(--rule)] py-6 first:border-0"
                >
                  <div className="col-span-12 md:col-span-5">
                    <div className="h-5 w-40 animate-pulse rounded-full bg-[var(--rule-strong)]" />
                    <div className="mt-3 h-3 w-32 animate-pulse rounded-full bg-[var(--rule)]" />
                  </div>
                  <div className="col-span-12 mt-3 md:col-span-7 md:mt-0">
                    <div className="h-3 w-full animate-pulse rounded-full bg-[var(--rule)]" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && error && (
            <div role="alert" className="glass-panel max-w-2xl p-7 sm:p-9">
              <p className="display-sm">Repository feed is unavailable right now.</p>
              <p className="mt-3 text-[0.875rem] text-[var(--text-soft)]">
                GitHub did not return the list. The case studies above are still complete, and you can
                browse every repository directly on the profile.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button type="button" onClick={retry} className="btn-primary">
                  Try again
                </button>
                <a
                  href={PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Browse on GitHub
                  <Icon icon={ArrowUpRight} size="control" />
                </a>
              </div>
              <p className="mt-4 text-[0.8125rem] text-[var(--text-faint)]">
                Repositories are also linked from each case study above where one exists.
              </p>
            </div>
          )}

          {!loading && !error && repos.length === 0 && (
            <div className="glass-panel max-w-2xl p-7 sm:p-9">
              <p className="display-sm">No public repositories to list.</p>
              <p className="mt-3 text-[0.875rem] text-[var(--text-soft)]">
                GitHub returned an empty list for this account. The case studies above are the
                finished work, and the profile has everything else.
              </p>
              <a
                href={PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
              >
                Browse GitHub
                <Icon icon={ArrowUpRight} />
              </a>
            </div>
          )}

          {!loading && !error && repos.length > 0 && filteredRepos.length === 0 && (
            <div className="glass-panel max-w-2xl p-7 sm:p-9">
              <p className="text-[0.9375rem] text-[var(--text-soft)]">
                No repositories use {selectedLanguage}.
              </p>
              <button
                type="button"
                onClick={() => setSelectedLanguage('All')}
                className="mt-3 inline-flex min-h-[44px] items-center text-[0.875rem] text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
              >
                Show all {repos.length} repositories
              </button>
            </div>
          )}

          {!loading && !error &&
            filteredRepos.map((repo, index) => (
              <Reveal key={repo.id} delay={Math.min(index * 40, 120)}>
                <RepoRow project={repo} />
              </Reveal>
            ))}

          {!loading && !error && filteredRepos.length > 0 && (
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              See everything on GitHub
              <Icon icon={ArrowRight} />
            </a>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projects;
