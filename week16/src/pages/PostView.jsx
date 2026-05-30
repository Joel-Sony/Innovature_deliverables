import { useParams, Link, useNavigate } from 'react-router-dom'
import './PostView.css'

export default function PostView({ posts }) {

  const { id } = useParams()
  const navigate = useNavigate()

  const post = posts.find(p => p.id === Number(id))

  if (!posts.length) {
    return (
      <main className="post-page">
        <p>Loading...</p>
      </main>
    )
  }

  if (!post) {
    return (
      <main className="post-page">
        <p className="not-found-msg">
          Post not found. <Link to="/">← Back to posts</Link>
        </p>
      </main>
    )
  }

  return (
    <main className="post-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <article className="post-article">
        <div className="post-meta">
          <span className="badge">
            User {post.userId}
          </span>

          <span className="meta-read">
            {Math.ceil(post.body.split(' ').length / 200)} min read
          </span>
        </div>

        <h1 className="post-title">
          {post.title}
        </h1>

        <hr className="divider" />

        <div className="post-body">
          {post.body.split('\n').map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </article>
    </main>
  )
}