import { Link } from 'react-router-dom'

export default function BlogCard({ post, index }) {
    const delay = (index % 6) + 1

    return (
        <Link to={`/blog/${post.slug}`} className={`blog-card animate-fadeInUp delay-${delay}`}>
            <div className="blog-card__cover">
                <img src={post.coverImage} alt={post.title} loading="lazy" />
            </div>
            <div className="blog-card__body">
                <div className="blog-card__tags">
                    {post.tags.map((tag, i) => (
                        <span key={tag} className={`tag ${post.tagClasses[i] || ''}`}>{tag}</span>
                    ))}
                </div>
                <h3 className="blog-card__title">{post.title}</h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <div className="blog-card__meta">
                    <div className="blog-card__author">
                        <div className="blog-card__avatar">{post.authorInitials}</div>
                        <span>{post.author}</span>
                    </div>
                    <span>{post.readTime}</span>
                </div>
            </div>
        </Link>
    )
}
