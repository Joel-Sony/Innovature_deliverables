import { useParams } from 'react-router-dom'; 
import POSTS from './posts';
import { Link } from 'react-router-dom'

export default function Post(){
    const {id} = useParams()
    let post = POSTS[Number(id) - 1]
    
    if (!post) {
        return <p>Post not found</p>;
    }
    return(
        <>
            <BlogPost title = {post.title} category = {post.category} excerpt = {post.excerpt} body = {post.body} />
            <Link to = "/"> Go back </Link>
        </>
    )


}

function BlogPost({ title, category, excerpt, body }) {
  return (
    <div style={styles.container}>

      <span style={styles.category}>
        {category}
      </span>

      <h1 style={styles.title}>
        {title}
      </h1>

      <p style={styles.excerpt}>
        {excerpt}
      </p>

      <div style={styles.body}>
        {body}
      </div>

    </div>
  )
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '40px auto',
    padding: '24px',
    lineHeight: '1.8',
    fontFamily: 'Arial, sans-serif',
    overflow: 'hidden'
  },

  category: {
    display: 'inline-block',
    padding: '6px 12px',
    marginBottom: '16px',
    backgroundColor: '#eee',
    borderRadius: '999px',
    fontSize: '14px',
    fontWeight: 'bold',
  },

  title: {
    fontSize: '42px',
    marginBottom: '16px',
  },

  excerpt: {
    fontSize: '20px',
    color: '#666',
    marginBottom: '32px',
    fontStyle: 'italic',
  },

  body: {
    fontSize: '18px',

  },
}
