import { Link } from 'react-router-dom'
import BlogCard from '../components/BlogCard'
import posts from '../data/posts'

const categories = [
    { icon: '💻', name: 'Technology', count: '12 articles' },
    { icon: '🎨', name: 'Design', count: '8 articles' },
    { icon: '⚡', name: 'Productivity', count: '10 articles' },
    { icon: '🌿', name: 'Lifestyle', count: '6 articles' },
    { icon: '🔒', name: 'Security', count: '5 articles' },
]

export default function Home() {
    const featured = posts.slice(0, 3)

    return (
        <div className="page-enter">
            {/* Hero */}
            <section className="hero">
                <div className="hero__bg"></div>
                <div className="container hero__content">
                    <div className="hero__badge">✨ Welcome to Bloggy</div>
                    <h1 className="hero__title">
                        Ideas that <span className="gradient-text">inspire</span>,<br />
                        stories that <span className="gradient-text--warm">matter</span>.
                    </h1>
                    <p className="hero__subtitle">
                        A curated space for thoughtful writing on technology, design, productivity,
                        and the human experience. Dive in and discover something new.
                    </p>
                    <div className="hero__actions">
                        <Link to="/blog" className="btn btn--primary">Explore Articles →</Link>
                        <Link to="/about" className="btn btn--outline">About Us</Link>
                    </div>
                    <div className="hero__stats">
                        <div>
                            <div className="hero__stat-value gradient-text">50+</div>
                            <div className="hero__stat-label">Articles Published</div>
                        </div>
                        <div>
                            <div className="hero__stat-value gradient-text">12K</div>
                            <div className="hero__stat-label">Monthly Readers</div>
                        </div>
                        <div>
                            <div className="hero__stat-value gradient-text">5</div>
                            <div className="hero__stat-label">Topics Covered</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Posts */}
            <section className="featured">
                <div className="container">
                    <div className="featured__header">
                        <div>
                            <h2 className="section-title">
                                Featured <span className="gradient-text">Articles</span>
                            </h2>
                            <p className="section-subtitle">
                                Hand-picked reads from our latest collection
                            </p>
                        </div>
                        <Link to="/blog" className="btn btn--outline">View All →</Link>
                    </div>
                    <div className="blog-grid">
                        {featured.map((post, i) => (
                            <BlogCard key={post.id} post={post} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="categories">
                <div className="container">
                    <div style={{ textAlign: 'center' }}>
                        <h2 className="section-title">
                            Browse by <span className="gradient-text">Category</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>
                            Explore the topics we cover
                        </p>
                    </div>
                    <div className="categories__grid">
                        {categories.map((cat, i) => (
                            <div key={cat.name} className={`category-card animate-fadeInUp delay-${i + 1}`}>
                                <div className="category-card__icon">{cat.icon}</div>
                                <div className="category-card__name">{cat.name}</div>
                                <div className="category-card__count">{cat.count}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="newsletter-cta">
                <div className="container">
                    <div className="newsletter-cta__card glass-card">
                        <div className="newsletter-cta__content">
                            <h2 className="newsletter-cta__title">
                                Never Miss a <span className="gradient-text">Post</span>
                            </h2>
                            <p className="newsletter-cta__subtitle">
                                Join our newsletter and get the latest articles delivered straight to your inbox. No spam, ever.
                            </p>
                            <form className="newsletter-cta__form" onSubmit={(e) => e.preventDefault()}>
                                <input type="email" placeholder="Enter your email address" />
                                <button type="submit" className="btn btn--primary">Subscribe</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
