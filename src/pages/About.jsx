export default function About() {
    const values = [
        {
            icon: '✍️',
            title: 'Quality Writing',
            text: 'Every article is carefully researched, thoughtfully written, and reviewed before publishing. We value substance over clickbait.',
        },
        {
            icon: '🌍',
            title: 'Diverse Perspectives',
            text: 'We believe the best ideas emerge from diverse viewpoints. Our writers come from different backgrounds and fields.',
        },
        {
            icon: '💡',
            title: 'Actionable Insights',
            text: "We don't just inform — we empower. Every article aims to give you something you can apply in your own life or work.",
        },
    ]

    const team = [
        {
            name: 'Alex Morgan',
            role: 'Founder & Editor',
            initials: 'AM',
            gradient: 'var(--gradient-primary)',
            bio: 'Former software engineer turned writer. Passionate about the intersection of technology and human potential.',
        },
        {
            name: 'Sarah Chen',
            role: 'Tech Editor',
            initials: 'SC',
            gradient: 'var(--gradient-warm)',
            bio: 'Full-stack developer with a love for CSS artistry. Writes about web technologies and sustainable software.',
        },
        {
            name: 'Maya Rivera',
            role: 'Lifestyle Editor',
            initials: 'MR',
            gradient: 'var(--gradient-cool)',
            bio: 'Behavioral scientist and productivity nerd. Helps readers build better habits and systems.',
        },
    ]

    return (
        <div className="about page-enter">
            <div className="container">
                {/* Hero */}
                <div className="about__hero">
                    <h1 className="about__title">
                        About <span className="gradient-text">Bloggy</span>
                    </h1>
                    <p className="about__subtitle">
                        We're a small team of writers, engineers, and thinkers on a mission to
                        create content that educates, inspires, and sparks meaningful conversations.
                    </p>
                </div>

                {/* Mission */}
                <div className="about__mission">
                    <div className="about__mission-text">
                        <h2>Our <span className="gradient-text">Mission</span></h2>
                        <p>
                            Bloggy was born from a simple belief: the internet deserves more
                            thoughtful, well-crafted content. In a world of hot takes and
                            engagement bait, we choose depth.
                        </p>
                        <p>
                            We write for the curious — people who want to understand how
                            technology works, how to design beautiful things, how to build
                            better habits, and how to live more intentionally.
                        </p>
                        <p>
                            Every article we publish is free, ad-free, and written with care.
                            No paywalls, no pop-ups, no dark patterns. Just great writing.
                        </p>
                    </div>
                    <div className="about__mission-visual">
                        <img
                            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop"
                            alt="Writing workspace with laptop, coffee, and notebook"
                        />
                    </div>
                </div>

                {/* Values */}
                <div className="about__values">
                    <div style={{ textAlign: 'center' }}>
                        <h2 className="section-title">
                            What We <span className="gradient-text">Believe</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>
                            The principles that guide everything we do
                        </p>
                    </div>
                    <div className="about__values-grid">
                        {values.map((v, i) => (
                            <div key={v.title} className={`value-card animate-fadeInUp delay-${i + 1}`}>
                                <div className="value-card__icon">{v.icon}</div>
                                <h3 className="value-card__title">{v.title}</h3>
                                <p className="value-card__text">{v.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Team */}
                <div className="about__team">
                    <h2 className="section-title">
                        Meet the <span className="gradient-text">Team</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        The people behind the words
                    </p>
                    <div className="about__team-grid">
                        {team.map((member, i) => (
                            <div key={member.name} className={`team-card animate-fadeInUp delay-${i + 1}`}>
                                <div
                                    className="team-card__avatar"
                                    style={{ background: member.gradient }}
                                >
                                    {member.initials}
                                </div>
                                <h3 className="team-card__name">{member.name}</h3>
                                <div className="team-card__role">{member.role}</div>
                                <p className="team-card__bio">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
