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
  usePageTitle(post ? `${post.title} ΓÇö Neeraj Kumhar` : 'Post not found ΓÇö Neeraj Kumhar');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const relatedPosts = getPostsByDate()
    .filter((candidate) => candidate.id !== post?.id)
    .slice(0, 2);

  if (!post) {
    return (
      <div className="container-editorial flex min-h-[52vh] flex-col justify-center py-8">
        <Reveal>
          <div className="glass-panel mx-auto max-w-xl p-5 text-center sm:p-6">
            <h1 className="display-lg">Article not found</h1>
            <p className="measure mx-auto mt-3 text-[var(--text-soft)]">
              This article doesn&rsquo;t exist or has been removed.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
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
      <div className="container-editorial pt-5 sm:pt-8">
        <Link
          to="/blog"
          className="inline-flex min-h-[36px] items-center gap-1.5 text-[0.8125rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
        >
          <Icon icon={ArrowLeft} />
          All articles
        </Link>

        <Reveal>
          <article className="glass-panel mx-auto mt-5 max-w-[40rem] p-4 sm:mt-7 sm:p-6 lg:p-6">
            <header>
              <p className="text-[0.75rem] text-[var(--text-faint)]">
                {formatDate(post.date)} &middot; {post.readTime} min read
              </p>

              <h1 className="display-lg mt-3">{post.title}</h1>
              <p className="measure mt-3 text-[var(--text-soft)]">{post.excerpt}</p>
            </header>

            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="mt-5 aspect-[16/9] w-full rounded-lg border border-[var(--rule)] object-cover"
              />
            )}

            <div className="prose-body mt-6">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {stripLeadingTitle(post.content)}
              </ReactMarkdown>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] pt-3">
              <span className="text-[0.75rem] text-[var(--text-faint)]">Neeraj Kumhar</span>
              <Link
                to="/contact"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-[0.8125rem] text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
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
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {relatedPosts.map((related) => (
              <Reveal key={related.id}>
                <Link
                  to={`/blog/${related.id}`}
                  className="glass-panel grid grid-cols-12 gap-x-4 gap-y-1.5 p-4 transition-colors duration-150 hover:text-[var(--accent)] sm:p-4"
                >
                  <div className="col-span-12 md:col-span-8">
                    <h3 className="display-sm">{related.title}</h3>
                    <p className="mt-1.5 text-[0.8125rem] text-[var(--text-soft)]">
                      {related.excerpt}
                    </p>
                  </div>
                  <span className="col-span-12 text-[0.75rem] text-[var(--text-faint)] md:col-span-4 md:text-right">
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