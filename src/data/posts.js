const posts = [
  {
    id: 1,
    slug: 'the-future-of-artificial-intelligence',
    title: 'The Future of Artificial Intelligence in 2026',
    excerpt: 'Explore how AI is transforming industries, reshaping creativity, and what the next wave of intelligent systems looks like for developers and businesses alike.',
    content: `
      <h2>The AI Revolution Is Here</h2>
      <p>Artificial intelligence has moved far beyond the realm of science fiction. In 2026, we're witnessing an unprecedented convergence of computing power, data availability, and algorithmic innovation that is reshaping every industry imaginable.</p>
      
      <p>From healthcare diagnostics that outperform human specialists to creative tools that co-author novels and compose symphonies, AI is no longer a future promise — it's today's reality.</p>

      <blockquote>"The question is no longer whether AI will change the world, but how fast and how profoundly it will do so."</blockquote>

      <h2>Key Trends to Watch</h2>
      <p>Several transformative trends are defining the AI landscape this year:</p>
      <ul>
        <li><strong>Multimodal AI:</strong> Systems that seamlessly understand and generate text, images, video, and audio simultaneously.</li>
        <li><strong>AI Agents:</strong> Autonomous systems that can plan, reason, and execute complex multi-step tasks.</li>
        <li><strong>On-device AI:</strong> Powerful models running locally on phones and laptops, ensuring privacy and speed.</li>
        <li><strong>AI-native development:</strong> New programming paradigms where AI is a first-class collaborator in code creation.</li>
      </ul>

      <h2>What This Means for Developers</h2>
      <p>For software engineers, the shift is seismic. Traditional coding workflows are being augmented — and in some cases replaced — by AI pair programmers that understand context, suggest architectures, and debug in real-time.</p>

      <p>The developers who thrive will be those who learn to work alongside AI, leveraging it as a force multiplier rather than viewing it as a threat. The best code in 2026 is human-directed, AI-accelerated.</p>

      <h3>Building Responsibly</h3>
      <p>With great power comes great responsibility. As AI systems become more capable, the importance of alignment, safety, and ethical deployment has never been greater. Every engineer building with AI must consider not just what their system can do, but what it should do.</p>

      <p>The future of AI isn't just about capability — it's about wisdom in how we deploy it.</p>
    `,
    author: 'Alex Morgan',
    authorInitials: 'AM',
    date: 'Feb 12, 2026',
    readTime: '8 min read',
    tags: ['Technology', 'AI'],
    tagClasses: ['tag', 'tag--cyan'],
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
  },
  {
    id: 2,
    slug: 'mastering-modern-css-techniques',
    title: 'Mastering Modern CSS: From Grid to Container Queries',
    excerpt: 'A deep dive into the CSS features that are changing how we build layouts — including subgrid, container queries, :has(), and the future of responsive design.',
    content: `
      <h2>CSS Has Grown Up</h2>
      <p>Gone are the days when CSS was "just for styling." Modern CSS is a powerful layout and interaction engine that continues to evolve at a breathtaking pace. If you haven't updated your CSS knowledge recently, you might be surprised at what's possible without a single line of JavaScript.</p>

      <h2>Container Queries: The Game Changer</h2>
      <p>For years, developers begged for container queries — the ability to style elements based on their parent's size rather than the viewport. In 2026, container queries have gone mainstream, and they've fundamentally changed how we think about component-based design.</p>

      <pre><code>.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 200px 1fr;
  }
}</code></pre>

      <h2>Subgrid Is a Layout Revolution</h2>
      <p>CSS Subgrid allows nested elements to participate in their parent's grid tracks. This means perfectly aligned card layouts, form labels, and other patterns that were previously impossible without hacks.</p>

      <h3>The :has() Selector</h3>
      <p>Often called the "parent selector," <code>:has()</code> lets you style elements based on their contents or sibling state. It's one of the most powerful additions to CSS in the last decade.</p>

      <blockquote>"Modern CSS doesn't replace JavaScript — it means you need far less of it."</blockquote>

      <h2>What's Next</h2>
      <p>The CSS Working Group continues to push boundaries with proposals for scroll-driven animations, anchor positioning, and native masonry layouts. The future of web styling has never been brighter.</p>
    `,
    author: 'Sarah Chen',
    authorInitials: 'SC',
    date: 'Feb 10, 2026',
    readTime: '6 min read',
    tags: ['CSS', 'Design'],
    tagClasses: ['tag--pink', 'tag'],
    coverImage: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=500&fit=crop',
  },
  {
    id: 3,
    slug: 'building-habits-that-stick',
    title: 'Building Habits That Stick: A Science-Based Guide',
    excerpt: 'Why most habits fail and what neuroscience tells us about building lasting behavioral change through environment design and identity shifts.',
    content: `
      <h2>Why Habits Matter</h2>
      <p>Research shows that roughly 40% of our daily actions are habitual — performed without conscious thought. This means nearly half of your life runs on autopilot. The quality of your habits literally determines the quality of your life.</p>

      <h2>The Habit Loop</h2>
      <p>Every habit follows a neurological pattern: cue → craving → response → reward. Understanding this loop is the key to both building good habits and breaking bad ones.</p>

      <blockquote>"You do not rise to the level of your goals. You fall to the level of your systems." — James Clear</blockquote>

      <h2>Four Laws of Behavior Change</h2>
      <ul>
        <li><strong>Make it obvious:</strong> Design your environment so the cues for good habits are visible and unavoidable.</li>
        <li><strong>Make it attractive:</strong> Pair habits you need to do with habits you want to do (temptation bundling).</li>
        <li><strong>Make it easy:</strong> Reduce friction. The two-minute rule states: scale any habit down to something you can do in two minutes.</li>
        <li><strong>Make it satisfying:</strong> Use immediate rewards. Track your streaks. Never miss twice.</li>
      </ul>

      <h3>Identity-Based Habits</h3>
      <p>The most powerful driver of lasting change isn't focusing on what you want to achieve, but who you want to become. Instead of "I want to run a marathon," think "I am a runner." Every action becomes a vote for the type of person you wish to be.</p>

      <h2>Practical Implementation</h2>
      <p>Start with one habit. Make it impossibly small. Stack it onto something you already do. Track it visually. Celebrate tiny wins. The compound effect of 1% improvements will astound you over time.</p>
    `,
    author: 'Maya Rivera',
    authorInitials: 'MR',
    date: 'Feb 8, 2026',
    readTime: '7 min read',
    tags: ['Lifestyle', 'Productivity'],
    tagClasses: ['tag--orange', 'tag--cyan'],
    coverImage: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&h=500&fit=crop',
  },
  {
    id: 4,
    slug: 'introduction-to-web-security',
    title: 'Web Security Essentials Every Developer Must Know',
    excerpt: 'From XSS to CSRF, understand the most critical web security vulnerabilities and how to defend your applications against them.',
    content: `
      <h2>Security Is Not Optional</h2>
      <p>In an era where data breaches make headlines daily, web security isn't a "nice to have" — it's a fundamental responsibility of every developer. Yet many applications ship with preventable vulnerabilities that put users at risk.</p>

      <h2>The OWASP Top 10</h2>
      <p>The Open Web Application Security Project maintains a list of the most critical security risks. Let's explore the ones every developer must understand:</p>

      <h3>Cross-Site Scripting (XSS)</h3>
      <p>XSS occurs when an attacker injects malicious scripts into web pages viewed by other users. Always sanitize user input, use Content Security Policy headers, and leverage framework-level protections.</p>

      <h3>SQL Injection</h3>
      <p>Never concatenate user input into database queries. Use parameterized queries or ORM methods that automatically handle escaping.</p>

      <pre><code>// ❌ Vulnerable
db.query("SELECT * FROM users WHERE id = " + userId);

// ✅ Safe
db.query("SELECT * FROM users WHERE id = ?", [userId]);</code></pre>

      <h3>Cross-Site Request Forgery (CSRF)</h3>
      <p>CSRF tricks authenticated users into making unintended requests. Protect against it with CSRF tokens, SameSite cookie attributes, and checking the Origin header.</p>

      <blockquote>"The only secure system is one that is powered off, cast in a block of concrete, and sealed in a lead-lined room."</blockquote>

      <h2>Best Practices</h2>
      <ul>
        <li>Always use HTTPS</li>
        <li>Implement proper authentication and authorization</li>
        <li>Keep dependencies updated</li>
        <li>Use security headers (CSP, HSTS, X-Frame-Options)</li>
        <li>Log and monitor for suspicious activity</li>
      </ul>
    `,
    author: 'James Liu',
    authorInitials: 'JL',
    date: 'Feb 5, 2026',
    readTime: '9 min read',
    tags: ['Security', 'Web Dev'],
    tagClasses: ['tag', 'tag--pink'],
    coverImage: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=500&fit=crop',
  },
  {
    id: 5,
    slug: 'remote-work-productivity-playbook',
    title: 'The Remote Work Productivity Playbook',
    excerpt: 'Proven strategies for staying focused, maintaining work-life balance, and thriving as a remote worker in the modern digital landscape.',
    content: `
      <h2>Remote Work Is Here to Stay</h2>
      <p>The remote work experiment that began during the pandemic has evolved into a permanent paradigm shift. But working from home effectively requires intentional systems, boundaries, and strategies that most people never formally learn.</p>

      <h2>Designing Your Environment</h2>
      <p>Your workspace shapes your work. Invest in a dedicated work area — even if it's just a corner of a room. The physical separation between "work space" and "living space" creates a psychological boundary that makes switching modes easier.</p>

      <h3>The Deep Work Protocol</h3>
      <p>Cal Newport's concept of deep work — focused, uninterrupted cognitive effort — is the superpower of remote workers. Block 2-4 hours each day for deep work. During these blocks:</p>
      <ul>
        <li>Close all communication apps (Slack, email, messages)</li>
        <li>Put your phone in another room</li>
        <li>Use a full-screen, distraction-free environment</li>
        <li>Work on your single most important task</li>
      </ul>

      <blockquote>"Clarity about what matters provides clarity about what does not."</blockquote>

      <h2>Maintaining Connection</h2>
      <p>The biggest risk of remote work isn't productivity — it's isolation. Proactively schedule social interactions, join communities, and have "water cooler" calls that aren't about work.</p>

      <h2>The Energy Management Framework</h2>
      <p>Forget time management. Focus on energy management. Identify your peak energy hours and schedule your hardest work there. Use low-energy periods for administrative tasks, emails, and meetings.</p>
    `,
    author: 'Alex Morgan',
    authorInitials: 'AM',
    date: 'Feb 2, 2026',
    readTime: '6 min read',
    tags: ['Productivity', 'Lifestyle'],
    tagClasses: ['tag--cyan', 'tag--orange'],
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop',
  },
  {
    id: 6,
    slug: 'sustainable-tech-green-coding',
    title: 'Sustainable Tech: The Rise of Green Coding',
    excerpt: 'How developers can reduce the carbon footprint of software through efficient algorithms, smart architecture choices, and eco-conscious hosting.',
    content: `
      <h2>Software Has a Carbon Footprint</h2>
      <p>We rarely think about it, but software consumes energy — a lot of it. Data centers currently account for about 1-1.5% of global electricity consumption, and that number is growing. Every inefficient database query, every bloated JavaScript bundle, every unnecessary API call contributes to this environmental cost.</p>

      <h2>Green Coding Principles</h2>
      <p>Green coding is the practice of writing software that minimizes energy consumption and environmental impact. It's not about sacrificing performance — in fact, green code is often faster and more efficient by nature.</p>

      <h3>Optimize Your Algorithms</h3>
      <p>An O(n²) algorithm doesn't just run slower — it consumes exponentially more energy. Choosing the right data structure and algorithm is one of the highest-impact decisions a developer can make for sustainability.</p>

      <h3>Reduce Data Transfer</h3>
      <ul>
        <li>Compress assets and use modern image formats (WebP, AVIF)</li>
        <li>Implement efficient caching strategies</li>
        <li>Use pagination and lazy loading</li>
        <li>Minimize third-party scripts and trackers</li>
      </ul>

      <blockquote>"The greenest code is the code you don't write."</blockquote>

      <h2>Choosing Sustainable Infrastructure</h2>
      <p>Major cloud providers now offer carbon-aware regions and renewable energy commitments. When choosing where to host, consider the energy mix of the data center, its Power Usage Effectiveness (PUE), and whether it runs on renewable energy.</p>

      <h2>Making It Part of Your Culture</h2>
      <p>Sustainability should be a first-class engineering concern, just like security and accessibility. Include energy efficiency in code reviews, measure your software's carbon footprint, and celebrate improvements.</p>
    `,
    author: 'Sarah Chen',
    authorInitials: 'SC',
    date: 'Jan 29, 2026',
    readTime: '7 min read',
    tags: ['Technology', 'Environment'],
    tagClasses: ['tag', 'tag--cyan'],
    coverImage: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&h=500&fit=crop',
  },
];

export default posts;
