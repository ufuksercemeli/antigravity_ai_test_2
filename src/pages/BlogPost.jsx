import { useParams, Link } from 'react-router-dom'
import posts from '../data/posts'
import BlogCard from '../components/BlogCard'

export default function BlogPost() {
    const { slug } = useParams()
    const post = posts.find((p) => p.slug === slug)

    if (!post) {
        return (
            <div className="blog-post page-enter" style={{ textAlign: 'center', paddingTop: '200px' }}>
                <h1>Post not found</h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>
                    The article you're looking for doesn't exist.
                </p>
                <Link to="/blog" className="btn btn--primary" style={{ marginTop: '24px' }}>
                    ← Back to Blog
                </Link>
            </div>
        )
    }

    const related = posts.filter((p) => p.id !== post.id).slice(0, 3)

    return (
        <div className="blog-post page-enter">
            <div className="container">
                {/* Hero */}
                <div className="blog-post__hero">
                    <img src={post.coverImage} alt={post.title} />
                    <div className="blog-post__hero-overlay">
                        <div className="blog-post__category">
                            {post.tags.map((tag, i) => (
                                <span key={tag} className={`tag ${post.tagClasses[i] || ''}`} style={{ marginRight: '8px' }}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <h1 className="blog-post__title">{post.title}</h1>
                        <div className="blog-post__meta-row">
                            <span>{post.author}</span>
                            <span>📅 {post.date}</span>
                            <span>⏱ {post.readTime}</span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div
                    className="blog-post__content"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Author Bio */}
                <div className="author-bio glass-card">
                    <div className="author-bio__avatar">{post.authorInitials}</div>
                    <div>
                        <div className="author-bio__name">Written by {post.author}</div>
                        <div className="author-bio__description">
                            A passionate writer and thinker sharing insights on technology, design,
                            and the human experience. Follow along for weekly deep dives.
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Posts */}
            <section className="related-posts">
                <div className="container">
                    <h2 className="related-posts__title">
                        More <span className="gradient-text">Articles</span>
                    </h2>
                    <div className="blog-grid">
                        {related.map((p, i) => (
                            <BlogCard key={p.id} post={p} index={i} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
