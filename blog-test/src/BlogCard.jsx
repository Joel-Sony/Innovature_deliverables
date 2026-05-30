import { Link } from 'react-router-dom'
function BlogCard({ title, category, excerpt, body, onClick }) {
  return (

    <div style={styles.card} onClick = {onClick}>
      
      <span style={styles.category}>
        {category}
      </span>

      <h2 style={styles.title}>
        {title}
      </h2>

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
  card: {
    border: '1px solid #ddd',
    borderRadius: '12px',
    padding: '16px',
    maxWidth: '400px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
  },

  category: {
    display: 'inline-block',
    padding: '4px 10px',
    marginBottom: '10px',
    backgroundColor: '#eee',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 'bold',
  },

  title: {
    margin: '0 0 10px',
    fontSize: '24px',
  },

  excerpt: {
    color: '#666',
    marginBottom: '12px',
  },

  body: {
    fontSize: '14px',
    lineHeight: '1.5',
  },
}

export default BlogCard