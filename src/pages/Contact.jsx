import { useState } from 'react'

export default function Contact() {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
    }

    return (
        <div className="contact page-enter">
            <div className="container">
                <div className="contact__header">
                    <h1 className="contact__title">
                        Get in <span className="gradient-text">Touch</span>
                    </h1>
                    <p className="contact__subtitle">
                        Have a question, idea, or just want to say hello? We'd love to hear from you.
                    </p>
                </div>

                <div className="contact__grid">
                    <form className="contact__form glass-card" onSubmit={handleSubmit}>
                        <div className="contact__form-group">
                            <label htmlFor="name">Your Name</label>
                            <input type="text" id="name" placeholder="John Doe" required />
                        </div>
                        <div className="contact__form-group">
                            <label htmlFor="email">Email Address</label>
                            <input type="email" id="email" placeholder="john@example.com" required />
                        </div>
                        <div className="contact__form-group">
                            <label htmlFor="subject">Subject</label>
                            <input type="text" id="subject" placeholder="What's this about?" required />
                        </div>
                        <div className="contact__form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" placeholder="Tell us what's on your mind..." required></textarea>
                        </div>
                        <button type="submit" className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
                            {submitted ? '✓ Message Sent!' : 'Send Message →'}
                        </button>
                    </form>

                    <div className="contact__info">
                        <div className="contact__info-item">
                            <div className="contact__info-icon">📧</div>
                            <div>
                                <div className="contact__info-label">Email</div>
                                <div className="contact__info-value">hello@bloggy.com</div>
                            </div>
                        </div>
                        <div className="contact__info-item">
                            <div className="contact__info-icon">📍</div>
                            <div>
                                <div className="contact__info-label">Location</div>
                                <div className="contact__info-value">San Francisco, CA</div>
                            </div>
                        </div>
                        <div className="contact__info-item">
                            <div className="contact__info-icon">🕐</div>
                            <div>
                                <div className="contact__info-label">Response Time</div>
                                <div className="contact__info-value">Within 24 hours</div>
                            </div>
                        </div>
                        <div className="contact__info-item">
                            <div className="contact__info-icon">💬</div>
                            <div>
                                <div className="contact__info-label">Social</div>
                                <div className="contact__info-value">@bloggy on all platforms</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
