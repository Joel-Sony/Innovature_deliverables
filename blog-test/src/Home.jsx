import POSTS from './posts'
import BlogCard from './BlogCard'
import { Link } from 'react-router-dom'

export default function Home() {

    return (
        <div style={styles.grid}>
            {POSTS.map(post => (
                <Link
                    key={post.id}
                    to={`/post/${post.id}`}
                    style={styles.link}
                >
                    <BlogCard
                        title={post.title}
                        excerpt={post.excerpt}
                        body={post.body}
                        category={post.category}
                    />
                </Link>
            ))}
        </div>
    )
}

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        padding: '20px',
    },

    link: {
        textDecoration: 'none',
        color: 'inherit',
    }
}