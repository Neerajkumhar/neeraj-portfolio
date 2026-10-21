import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BlogPost, getPostsByDate } from '../data/blog';
import { usePageTitle } from '../hooks/usePageTitle';
import Icon from '../components/Icon';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const PostRow: React.FC<{ post: BlogPost }> = ({ post }) => (
  <article className="grid grid-cols-12 gap-x-6 gap-y-2 border-t border-[var(--rule)] py-6">
    <div className="col-span-12 md:col-span-8">
      <h3 className="display-sm">
        <Link
          to={`/blog/${post.id}`}
          className="transition-colors duration-150 hover:text-[var(--accent)]"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 max-w-[62ch] text-[0.9375rem] text-[var(--text-soft)]">{post.excerpt}</p>
    </div>
    <p className="col-span-12 text-[0.8125rem] text-[var(--text-faint)] md:col-span-4 md:text-right">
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
      <div className="container-editorial flex min-h-[60vh] flex-col justify-center py-20">
        <h1 className="display-lg">Writing</h1>
        <p className="measure mt-5 text-[var(--text-soft)]">
          No articles are published yet. New write-ups from shipped projects will appear here.
        </p>
        <Link to="/projects" className="btn-ghost mt-8 w-fit">
          See the projects
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <section className="container-editorial pt-10 sm:pt-14">
          <h1 className="display-lg">Writing</h1>
          <p className="measure mt-5 text-[var(--text-soft)]">
            Notes from shipped projects: the decisions, trade-offs, and details that matter.
            {allPosts.length > 0 && (
              <>
                {' '}
                {allPosts.length} {allPosts.length === 1 ? 'article' : 'articles'} so far.
              </>
            )}
          </p>
      </section>

      <section className="container-editorial section">
        <div className="border-t border-[var(--rule-strong)] pt-7">
          <p className="text-[0.8125rem] text-[var(--text-faint)]">
            Latest &middot; {formatDate(featuredPost.date)} &middot; {featuredPost.readTime} min read
          </p>

          <h2 className="display-lg mt-5 max-w-3xl">
            <Link
              to={`/blog/${featuredPost.id}`}
              className="transition-colors duration-150 hover:text-[var(--accent)]"
            >
              {featuredPost.title}
            </Link>
          </h2>

          <p className="measure mt-4 text-[0.9375rem] text-[var(--text-soft)]">
            {featuredPost.excerpt}
          </p>

          <Link
            to={`/blog/${featuredPost.id}`}
            className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-[0.875rem] text-[var(--accent)] underline decoration-1 underline-offset-4 hover:no-underline"
          >
            Read article
            <Icon icon={ArrowRight} />
          </Link>
        </div>

        {otherPosts.length > 0 && (
          <div className="mt-12">
            <h2 className="display-md">Earlier</h2>
            <div className="mt-5 border-b border-[var(--rule)]">
              {otherPosts.map((post) => (
                <PostRow key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Blog;
