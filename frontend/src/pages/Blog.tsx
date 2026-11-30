import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BlogPost, getPostsByDate } from '../data/blog';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const PostRow: React.FC<{ post: BlogPost }> = ({ post }) => (
  <article className="glass-panel grid grid-cols-12 gap-x-4 gap-y-1.5 p-4 sm:p-4">
    <div className="col-span-12 md:col-span-8">
      <h3 className="display-sm">
        <Link
          to={`/blog/${post.id}`}
          className="transition-colors duration-150 hover:text-[var(--accent)]"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-1.5 max-w-[56ch] text-[0.8125rem] text-[var(--text-soft)]">{post.excerpt}</p>
    </div>
    <p className="col-span-12 text-[0.75rem] text-[var(--text-faint)] md:col-span-4 md:text-right">
      {formatDate(post.date)} &middot; {post.readTime} min read
    </p>
  </article>
);

const Blog: React.FC = () => {
  usePageTitle('Writing — Neeraj Kumhar');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const allPosts = getPostsByDate();
  const featuredPost = allPosts[0];
  const otherPosts = allPosts.slice(1);

  if (!featuredPost) {
    return (
      <div className="container-editorial flex min-h-[52vh] flex-col justify-center py-8">
        <Reveal>
          <div className="glass-panel mx-auto max-w-xl p-5 text-center sm:p-6">
            <h1 className="display-lg">Writing</h1>
            <p className="measure mx-auto mt-3 text-[var(--text-soft)]">
              No articles are published yet. New write-ups from shipped projects will appear here.
            </p>
            <Link to="/projects" className="btn-ghost mt-5">
              See the projects
            </Link>
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div>
      <section className="container-editorial pt-5 sm:pt-8">
        <Reveal>
          <h1 className="display-lg">Writing</h1>
          <p className="measure mt-3 text-[0.875rem] text-[var(--text-soft)]">
            Notes from shipped projects: the decisions, trade-offs, and details that matter.
            {allPosts.length > 0 && (
              <>
                {' '}
                {allPosts.length} {allPosts.length === 1 ? 'article' : 'articles'} so far.
              </>
            )}
          </p>
        </Reveal>
      </section>

      <section className="container-editorial section">
        <Reveal>
          <article className="glass-panel p-4 sm:p-6 lg:p-6">
            <p className="text-[0.75rem] text-[var(--text-faint)]">
              Latest &middot; {formatDate(featuredPost.date)} &middot; {featuredPost.readTime} min read
            </p>

            <h2 className="display-lg mt-3 max-w-2xl">
              <Link
                to={`/blog/${featuredPost.id}`}
                className="transition-colors duration-150 hover:text-[var(--accent)]"
              >
                {featuredPost.title}
              </Link>
            </h2>

            <p className="measure mt-3 text-[0.8125rem] text-[var(--text-soft)]">
              {featuredPost.excerpt}
            </p>

            <Link
              to={`/blog/${featuredPost.id}`}
              className="mt-4 inline-flex min-h-[36px] items-center gap-1 text-[0.8125rem] text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
            >
              Read article
              <Icon icon={ArrowRight} />
            </Link>
          </article>
        </Reveal>

        {otherPosts.length > 0 && (
          <div className="mt-7">
            <h2 className="display-md">Earlier</h2>
            <div className="mt-5 grid gap-3">
              {otherPosts.map((post) => (
                <Reveal key={post.id}>
                  <PostRow post={post} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Blog;
