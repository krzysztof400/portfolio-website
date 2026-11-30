import Markdown, { defaultUrlTransform } from 'react-markdown'
import type { Components } from 'react-markdown'
import { posts } from './posts'

const newestFirst = [...posts].sort((a, b) => b.date.localeCompare(a.date))
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

function feedUrl(url: string) {
  const path = url.startsWith('/feed/') ? `${import.meta.env.BASE_URL}${url.slice(1)}` : url
  return defaultUrlTransform(path)
}

const markdownComponents: Components = {
  h1: ({ children }) => <h4>{children}</h4>,
  h2: ({ children }) => <h4>{children}</h4>,
  h3: ({ children }) => <h5>{children}</h5>,
  img: ({ src, alt, title }) => <img src={src || undefined} alt={alt ?? ''} title={title} loading="lazy" />,
}

export default function Feed() {
  return (
    <section>
      <h2>Feed</h2>
      {newestFirst.length === 0 ? (
        <p className="tile">No posts yet.</p>
      ) : (
        <ul className="tile-list feed-list">
          {newestFirst.map(({ date, title, cover, markdown }) => (
            <li key={`${date}-${title}`}>
              <article className="tile">
                <header className="feed-post-header">
                  <div>
                    <time className="meta" dateTime={date}>{dateFormat.format(new Date(date))}</time>
                    <h3>{title}</h3>
                  </div>
                  {cover && <img className="post-cover" src={feedUrl(cover.src)} alt={cover.alt} loading="lazy" />}
                </header>
                <div className="post-body">
                  <Markdown components={markdownComponents} urlTransform={feedUrl} skipHtml>
                    {markdown}
                  </Markdown>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
