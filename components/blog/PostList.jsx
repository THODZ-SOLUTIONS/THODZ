import { formatDate } from '@/lib/blog-format';

// The blog index: one ruled row per post, newest first. The whole row is the
// link target through the title; date, summary and author sit beside it.
export default function PostList({ locale, posts, t }) {
  return (
    <ol className="bl-list">
      {posts.map((p) => (
        <li key={p.slug} className="bl-row">
          <time className="bl-date" dateTime={p.date}>{formatDate(p.date, locale)}</time>
          <div className="bl-body">
            <h2><a href={`/${locale}/blog/${p.slug}`}>{p.title}</a></h2>
            <p className="bl-desc">{p.description}</p>
            <p className="bl-by">
              {p.author} · {t.readingTime.replace('{n}', p.readingMinutes)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
