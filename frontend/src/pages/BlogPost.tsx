import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPostById, getPostsByDate } from '../data/blog';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// Every post's markdown opens by repeating its own title as an `# h1`. The page
// header already renders that title, so strip it to avoid two <h1>s per page.
const stripLeadingTitle = (markdown: string) =>
  markdown.replace(/^\s*#\s+.*(?:\r?\n)+/, '');

const markdownComponents: Components = {
  pre: ({ children }) => (
    <pre tabIndex={0}>
      {children}
    </pre>
  ),
};

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = getPostById(id);
  usePageTitle(post ? `${post.title} — Neeraj Kumhar` : 'Post not found — Neeraj Kumhar');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const relatedPosts = getPostsByDate()
    .filter((candidate) => candidate.id !== post?.id)
    .slice(0, 2);

  if (!post) {
    return (
      <div className="container-editorial flex min-h-[60vh] flex-col justify-center py-16">
        <Reveal>
          <div className="glass-panel mx-auto max-w-2xl p-8 text-center sm:p-12">
            <h1 className="display-lg">Article not found</h1>
            <p className="measure mx-auto mt-5 text-[var(--text-soft)]">
              This article doesn&rsquo;t exist or has been removed.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/blog" className="btn-primary">
                <Icon icon={ArrowLeft} size="control" />
                All articles
              </Link>
              <Link to="/projects" className="btn-ghost">
                See the projects
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div>
      <div className="container-editorial pt-8 sm:pt-14">
        <Link
          to="/blog"
          className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
        >
          <Icon icon={ArrowLeft} />
          All articles
        </Link>

        <Reveal>
          <article className="glass-panel mx-auto mt-8 max-w-[46rem] p-7 sm:mt-12 sm:p-10 lg:p-12">
            <header>
              <p className="text-[0.8125rem] text-[var(--text-faint)]">
                {formatDate(post.date)} &middot; {post.readTime} min read
              </p>

              <h1 className="display-lg mt-4">{post.title}</h1>
              <p className="measure mt-4 text-[var(--text-soft)]">{post.excerpt}</p>
            </header>

            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="mt-8 aspect-[16/9] w-full rounded-[20px] border border-[var(--rule)] object-cover"
              />
            )}

            <div className="prose-body mt-10">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {stripLeadingTitle(post.content)}
              </ReactMarkdown>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-5">
              <span className="text-[0.8125rem] text-[var(--text-faint)]">Neeraj Kumhar</span>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
              >
                Get in touch
                <Icon icon={ArrowRight} />
              </Link>
            </div>
          </article>
        </Reveal>
      </div>

      {relatedPosts.length > 0 && (
        <section className="container-editorial section">
          <h2 className="display-md">Read next</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {relatedPosts.map((related) => (
              <Reveal key={related.id}>
                <Link
                  to={`/blog/${related.id}`}
                  className="glass-panel grid grid-cols-12 gap-x-6 gap-y-2 p-6 transition-colors duration-150 hover:text-[var(--accent)] sm:p-7"
                >
                  <div className="col-span-12 md:col-span-8">
                    <h3 className="display-sm">{related.title}</h3>
                    <p className="mt-2 text-[0.9375rem] text-[var(--text-soft)]">
                      {related.excerpt}
                    </p>
                  </div>
                  <span className="col-span-12 text-[0.8125rem] text-[var(--text-faint)] md:col-span-4 md:text-right">
                    {formatDate(related.date)}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default BlogPost;
