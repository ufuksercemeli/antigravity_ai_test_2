import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <Link to="/" className="navbar__logo" style={{ fontSize: '1.5rem' }}>
                            <span className="gradient-text">Bloggy</span>
                        </Link>
                        <p>
                            A modern blog exploring ideas at the intersection of technology,
                            design, and human potential. Written for the curious mind.
                        </p>
                    </div>

                    <div>
                        <h4 className="footer__heading">Explore</h4>
                        <ul className="footer__list">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/blog">Blog</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="footer__heading">Topics</h4>
                        <ul className="footer__list">
                            <li><a href="#">Technology</a></li>
                            <li><a href="#">Design</a></li>
                            <li><a href="#">Productivity</a></li>
                            <li><a href="#">Lifestyle</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="footer__heading">Stay Updated</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '12px' }}>
                            Get the latest posts delivered to your inbox.
                        </p>
                        <div className="footer__newsletter-input">
                            <input type="email" placeholder="your@email.com" />
                            <button>Join</button>
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <span>© 2026 Bloggy. All rights reserved.</span>
                    <div className="footer__socials">
                        <a href="#" aria-label="Twitter">𝕏</a>
                        <a href="#" aria-label="GitHub">GH</a>
                        <a href="#" aria-label="LinkedIn">in</a>
                        <a href="#" aria-label="RSS">⊕</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
