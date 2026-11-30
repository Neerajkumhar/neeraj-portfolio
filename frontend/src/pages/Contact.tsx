import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';

const Contact: React.FC = () => {
  usePageTitle('Contact — Neeraj Kumhar');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  };

  // No backend exists, so the form composes a real email rather than
  // pretending to POST somewhere.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.message.trim()) {
      setError(
        !formData.name.trim() && !formData.message.trim()
          ? 'Add your name and a message so the email has somewhere to go.'
          : !formData.name.trim()
            ? 'Add your name so I know who the email is from.'
            : 'Add a message so there is something to send.'
      );
      requestAnimationFrame(() => {
        document
          .getElementById(!formData.name.trim() ? 'name' : 'message')
          ?.focus();
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `${formData.message.trim()}\n\n—\n${formData.name.trim()}${
        formData.email.trim() ? `\n${formData.email.trim()}` : ''
      }`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const channels = [
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { label: 'Location', value: profile.location },
    { label: 'Availability', value: profile.availability },
    { label: 'GitHub', value: 'github.com/Neerajkumhar', href: profile.links.github },
    { label: 'LinkedIn', value: 'linkedin.com/in/neeraj-kumhar', href: profile.links.linkedin },
    { label: 'LeetCode', value: 'leetcode.com/u/neerajkumhar2005', href: profile.links.leetcode },
  ];

  return (
    <div>
      <section className="container-editorial pt-5 sm:pt-8">
        <Reveal>
          <h1 className="display-lg">Contact</h1>
          <p className="statement mt-3 max-w-[26ch] text-[var(--text)]">
            Tell me what you are building.
          </p>
          <div className="grid grid-cols-12 items-center gap-y-5 pt-4 lg:gap-x-8">
            <div className="col-span-12 lg:col-span-8">
              <p className="measure text-[0.875rem] text-[var(--text-soft)]">
                Open to remote roles and freelance projects. Tell me what you are building and where
                you need help &mdash; email is the fastest route, and I reply to everything.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <a
                href={`mailto:${profile.email}`}
                className="glass-pill group inline-flex min-h-[36px] max-w-full items-center justify-between gap-3 px-4 py-2 text-[0.8125rem] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                <span className="break-all">{profile.email}</span>
                <Icon
                  icon={ArrowUpRight}
                  size="control"
                  className="shrink-0 text-[var(--text-faint)] transition-colors duration-150 group-hover:text-[var(--accent)]"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-editorial section">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-4">
          <Reveal>
            <div className="glass-panel h-full p-4 sm:p-5">
              <h2 className="display-md">Direct</h2>
              <dl className="mt-4">
                {channels.map((channel) => (
                  <div
                    key={channel.label}
                    className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-3 border-t border-[var(--rule)] py-2.5 first:border-0"
                  >
                    <dt className="text-[0.75rem] text-[var(--text-faint)]">{channel.label}</dt>
                    <dd className="break-all text-[0.8125rem] text-[var(--text-soft)]">
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1 transition-colors duration-150 hover:text-[var(--accent)]"
                        >
                          {channel.value}
                          {channel.href.startsWith('http') && (
                            <Icon icon={ExternalLink} className="text-[var(--text-faint)]" />
                          )}
                        </a>
                      ) : (
                        channel.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="glass-panel h-full p-4 sm:p-5">
              <h2 className="display-md">Send a message</h2>

              <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-[0.75rem] text-[var(--text-soft)]">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="field"
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? 'form-error' : undefined}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-[0.75rem] text-[var(--text-soft)]">
                    Email <span className="text-[var(--text-faint)]">(optional)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="field"
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-[0.75rem] text-[var(--text-soft)]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={7}
                    className="field resize-y"
                    placeholder="What are you building, and what do you need help with?"
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? 'form-error' : undefined}
                  />
                </div>

                {error && (
                  <p id="form-error" role="alert" className="text-[0.8125rem] text-[var(--accent)]">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Open in mail client
                  <Icon icon={ArrowUpRight} size="control" />
                </button>

                <p className="text-[0.8125rem] leading-relaxed text-[var(--text-faint)]">
                  This composes the message and opens it in your own mail app. Prefer to write
                  directly? Email{' '}
                  <a href={`mailto:${profile.email}`} className="text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline">
                    {profile.email}
                  </a>
                  .
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Contact;
