# 🚀 VS Code-Inspired Developer Portfolio

A modern, premium developer portfolio website inspired by **Visual Studio Code**, designed for showcasing your skills as a Senior Software Engineer. Built with Next.js, React, TypeScript, and Tailwind CSS.

## ✨ Features

### 🎨 Design
- **VS Code Dark Theme** - Authentic VS Code color scheme and styling
- **Interactive Sidebar** - VS Code Explorer-style navigation
- **Tab System** - Multi-tab interface for different sections
- **Animated Code Editor** - Live typing animation with syntax highlighting
- **Glassmorphism Effects** - Modern UI with subtle depth
- **Smooth Animations** - Framer Motion powered micro-interactions
- **Fully Responsive** - Optimized for desktop, tablet, and mobile

### 📂 Sections

1. **Hero Section (About.tsx)**
   - Animated Java code with typing effect
   - Syntax highlighting
   - Line numbers
   - Blinking cursor

2. **About Section (About.tsx)**
   - TypeScript-formatted information
   - Professional bio
   - Expertise cards

3. **Skills Section (Skills.java)**
   - Folder structure UI
   - Animated skill bars
   - Categorized tech stack
   - Proficiency levels

4. **Projects Section (Projects.yaml)**
   - GitHub repository-style cards
   - Language indicators
   - Tech stack badges
   - Live demo links

5. **Architecture Section (Architecture.md)**
   - System design visualization
   - Interactive architecture diagram
   - Request flow simulation
   - Component descriptions

6. **Experience Section (Experience.json)**
   - Git commit log style
   - Timeline visualization
   - Career statistics
   - Tech stack per role

7. **Contact Section (Contact.sh)**
   - Interactive terminal
   - Command-line interface
   - Contact form
   - Social links

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Font:** JetBrains Mono

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🚀 Getting Started

The development server is now running at [http://localhost:3000](http://localhost:3000)

## 🎯 Customization Guide

### 1. Personal Information

Edit the following files to add your information:

**Hero Section** - `src/components/sections/HeroSection.tsx`
```typescript
// Update the codeLines array with your information
const codeLines = [
  'public class YourName {',
  '    private final String role = "Your Role";',
  // ...
];
```

**About Section** - `src/components/sections/AboutSection.tsx`
```typescript
const developer = {
    name: "Your Name",
    role: "Your Role",
    // ...
}
```

### 2. Skills

Edit `src/components/sections/SkillsSection.tsx`:
```typescript
const skillsData: SkillCategory[] = [
  {
    name: 'Backend',
    skills: [
      { name: 'Java', level: 95 },
      // Add your skills
    ],
  },
];
```

### 3. Projects

Edit `src/components/sections/ProjectsSection.tsx`:
```typescript
const projects: Project[] = [
  {
    name: 'Your-Project',
    description: 'Project description',
    tech: ['Tech1', 'Tech2'],
    github: 'your-github-url',
    demo: 'your-demo-url',
  },
];
```

### 4. Experience

Edit `src/components/sections/ExperienceSection.tsx`:
```typescript
const experiences: Experience[] = [
  {
    year: '2026',
    title: 'Your Title',
    company: 'Your Company',
    description: 'What you did',
    tech: ['Tech1', 'Tech2'],
  },
];
```

### 5. Contact Information

Edit `src/components/sections/ContactSection.tsx`:
```typescript
// Update email and social links
email: 'your.email@example.com'
github: 'https://github.com/yourusername'
linkedin: 'https://linkedin.com/in/yourprofile'
```

### 6. Colors

Edit `src/app/globals.css` to customize the VS Code theme colors:
```css
:root {
  --vscode-bg: #1e1e1e;
  --vscode-accent: #007acc;
  /* ... */
}
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints for:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎨 Features Breakdown

### Animations
- Page transitions with Framer Motion
- Typing animation in Hero section
- Hover effects on cards and buttons
- Smooth scrolling
- Tab switching animations
- Skill bar progress animations

### Interactions
- Collapsible sidebar
- Multi-tab system
- Interactive terminal
- Closable tabs
- Section navigation
- Contact form

### SEO Optimized
- Meta tags configured in `layout.tsx`
- Semantic HTML
- Accessible components
- Fast page load

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📚 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles & VS Code theme
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Main page
│   ├── components/
│   │   ├── Sidebar.tsx       # VS Code sidebar
│   │   ├── TabBar.tsx        # Tab system
│   │   └── sections/         # All page sections
│   │       ├── HeroSection.tsx
│   │       ├── AboutSection.tsx
│   │       ├── SkillsSection.tsx
│   │       ├── ProjectsSection.tsx
│   │       ├── ArchitectureSection.tsx
│   │       ├── ExperienceSection.tsx
│   │       └── ContactSection.tsx
│   └── lib/
│       └── utils.ts          # Utility functions
├── public/                   # Static assets
├── package.json
└── README.md
```

## 🌟 Key Features Explained

### VS Code UI
- Authentic VS Code color scheme
- File explorer navigation
- Tab bar with close functionality
- Status bar at bottom
- Activity bar icons

### Code Editor Effects
- Syntax highlighting
- Line numbers
- Typing animation
- Blinking cursor
- Language-specific files (.tsx, .java, .yaml, .md, .json, .sh)

### Professional Touches
- GitHub-style project cards
- Git commit log for experience
- Interactive terminal for contact
- System architecture diagrams
- Animated skill proficiency bars

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
The portfolio can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Google Cloud Platform
- Azure Static Web Apps

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🤝 Contributing

This is a personal portfolio template, but suggestions and improvements are welcome!

## 📧 Contact

Built with ❤️ by Shubham Khare

---

**Note:** Remember to update all placeholder links, emails, and personal information before deploying!

## 🎓 Learning Resources

This portfolio demonstrates:
- Next.js 16 App Router
- TypeScript best practices
- Framer Motion animations
- Tailwind CSS custom themes
- Component composition
- State management with React hooks
- Responsive design patterns

---

**Happy coding! 🚀**
