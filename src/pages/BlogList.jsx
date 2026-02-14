import { useState, useMemo } from 'react'
import BlogCard from '../components/BlogCard'
import posts from '../data/posts'

const allTags = ['All', ...new Set(posts.flatMap((p) => p.tags))]

export default function BlogList() {
    const [search, setSearch] = useState('')
    const [activeTag, setActiveTag] = useState('All')

    const filtered = useMemo(() => {
        return posts.filter((p) => {
            const matchSearch =
                !search ||
                p.title.toLowerCase().includes(search.toLowerCase()) ||
                p.excerpt.toLowerCase().includes(search.toLowerCase())
            const matchTag = activeTag === 'All' || p.tags.includes(activeTag)
            return matchSearch && matchTag
        })
    }, [search, activeTag])

    return (
        <div className="blog-list page-enter">
            <div className="container">
                <div className="blog-list__header">
                    <h1 className="blog-list__title">
                        The <span className="gradient-text">Blog</span>
                    </h1>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Discover articles on technology, design, productivity, and more
                    </p>
                    <div className="blog-list__search">
                        <input
                            type="text"
                            placeholder="Search articles..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="blog-list__filters">
                    {allTags.map((tag) => (
                        <button
                            key={tag}
                            className={`filter-btn ${activeTag === tag ? 'filter-btn--active' : ''}`}
                            onClick={() => setActiveTag(tag)}
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                {filtered.length > 0 ? (
                    <div className="blog-grid">
                        {filtered.map((post, i) => (
                            <BlogCard key={post.id} post={post} index={i} />
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
                        <p style={{ fontSize: '1.2rem' }}>No articles found matching your criteria.</p>
                        <button
                            className="btn btn--outline"
                            style={{ marginTop: '20px' }}
                            onClick={() => { setSearch(''); setActiveTag('All') }}
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
