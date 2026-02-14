# ✨ Bloggy

A modern, beautifully designed blog website built with **React** and **Vite**. Features a clean light-mode UI with smooth animations, elegant typography, and a fully responsive layout.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 📸 Preview

![Bloggy Hero Section](docs/screenshot-hero.png)

---

## 🚀 Features

- **🎨 Clean Light Design** — Soft whites, warm accents, and easy-on-the-eyes color palette
- **✨ Smooth Animations** — Subtle fade-in, slide-up reveals, and hover effects
- **📱 Fully Responsive** — Mobile hamburger menu and adaptive layouts for all screen sizes
- **🔍 Search & Filter** — Find articles by keyword or filter by category tags
- **📝 Rich Content** — Full blog articles with formatted headings, code blocks, blockquotes, and lists
- **🖼️ Real Images** — High-quality cover photos from Unsplash for every article
- **🎨 Custom Design System** — CSS custom properties, utility classes, and reusable components

## 📄 Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | **Home** | Animated hero section, featured posts grid, categories, newsletter CTA |
| `/blog` | **Blog** | All posts with search bar and tag-based filtering |
| `/blog/:slug` | **Post** | Full article with hero image, author bio, and related posts |
| `/about` | **About** | Mission statement, core values, and team members |
| `/contact` | **Contact** | Styled contact form with info sidebar |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Build Tool** | [Vite](https://vite.dev/) |
| **UI Library** | [React 19](https://react.dev/) |
| **Routing** | [React Router 7](https://reactrouter.com/) |
| **Styling** | Vanilla CSS (custom properties, keyframe animations) |
| **Typography** | [Google Fonts](https://fonts.google.com/) — Inter & Playfair Display |

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/bloggy.git

# Navigate to the project directory
cd bloggy

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

## 📁 Project Structure

```
Bloggy/
├── index.html              # HTML entry point with Google Fonts
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration with React plugin
├── docs/
│   └── screenshot-hero.png # Homepage screenshot
├── public/
│   └── vite.svg            # Favicon
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Router configuration (5 routes)
    ├── index.css           # Complete design system
    ├── components/
    │   ├── Navbar.jsx      # Sticky navbar + mobile menu
    │   ├── Footer.jsx      # Multi-column footer with newsletter signup
    │   ├── Layout.jsx      # Page layout wrapper (Navbar + Content + Footer)
    │   └── BlogCard.jsx    # Reusable blog post card component
    ├── pages/
    │   ├── Home.jsx        # Landing page with hero and featured content
    │   ├── BlogList.jsx    # Blog listing with search and tag filters
    │   ├── BlogPost.jsx    # Individual blog post view
    │   ├── About.jsx       # About page with mission, values, and team
    │   └── Contact.jsx     # Contact form with info sidebar
    └── data/
        └── posts.js        # Mock blog post data (6 articles)
```

## 🎨 Design Highlights

- **Color Palette**: Clean whites (`#fafafa`), soft blue accent (`#5b6af0`), teal (`#2ba8a4`), rose (`#e25d7c`)
- **Typography**: Inter for body text, Playfair Display for headings
- **Cards**: White backgrounds with soft shadows and subtle hover effects
- **Animations**: Staggered fade-in-up reveals and smooth image zoom on hover
- **Images**: High-quality Unsplash photos for all blog post covers

## 📝 Blog Content

Includes 6 sample articles covering:

1. 🤖 **The Future of Artificial Intelligence in 2026**
2. 🎨 **Mastering Modern CSS: From Grid to Container Queries**
3. 🧠 **Building Habits That Stick: A Science-Based Guide**
4. 🔒 **Web Security Essentials Every Developer Must Know**
5. 🏠 **The Remote Work Productivity Playbook**
6. 🌱 **Sustainable Tech: The Rise of Green Coding**

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  Built with 💜 by <strong>Google Antigravity AI, Bloggy Team</strong>
</p>
