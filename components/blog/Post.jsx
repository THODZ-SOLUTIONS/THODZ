import en from '@/lib/i18n/dictionaries/en';
import { formatDate, proseHtml } from '@/lib/blog-format';

// One article: back link, heading, byline, then the body at a reading measure.
// The body is authored in this repository, reviewed in pull requests and
// rendered to HTML at build time by lib/blog.js; nothing user-supplied reaches it.
export default function Post({ post, locale, t, backHref }) {
  return (
    <article className="container bl-post">
      <header className="bl-post__head">
        <a className="bl-back" href={backHref}>{t.back}</a>
        <h1>{post.title}</h1>
        <p className="bl-meta">
          {post.authorUrl ? (
            <a href={post.authorUrl} rel="author noopener">{post.author}</a>
          ) : (
            <span>{post.author}</span>
          )}
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          {post.updated ? (
            <span>
              {t.updated || en.blog.updated} <time dateTime={post.updated}>{formatDate(post.updated, locale)}</time>
            </span>
          ) : null}
          <span>{t.readingTime.replace('{n}', post.readingMinutes)}</span>
          {post.draft ? <span>{t.draft}</span> : null}
        </p>
        {post.canonical ? (
          <p className="bl-origin">
            {t.originallyPublished}{' '}
            <a href={post.canonical} rel="noopener">{new URL(post.canonical).hostname}</a>
          </p>
        ) : null}
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: proseHtml(post.html) }} />
    </article>
  );
}
