# Swaroop Salian - Portfolio Website

A modern, responsive portfolio website built with Next.js, Tailwind CSS, and Framer Motion. Features a dark aesthetic with neon blue gradients and smooth animations.

## 🚀 Features

- **Modern Design**: Dark theme with neon blue gradients and futuristic styling
- **Responsive**: Fully responsive design that works on all devices
- **Animations**: Smooth Framer Motion animations throughout the site
- **Interactive**: Hover effects, smooth scrolling, and interactive elements
- **Performance**: Optimized for speed and SEO
- **Accessibility**: Built with accessibility best practices

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom CSS variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Custom components with Radix UI primitives
- **TypeScript**: Full type safety

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── section.tsx
│   ├── navigation.tsx       # Navigation component
│   └── sections/            # Page sections
│       ├── hero.tsx
│       ├── about.tsx
│       ├── skills.tsx
│       ├── experience.tsx
│       ├── projects.tsx
│       ├── achievements.tsx
│       └── contact.tsx
├── lib/
│   └── utils.ts             # Utility functions
└── public/                  # Static assets
```

## 🎨 Design System

### Colors
- **Primary**: Neon blue (#00d4ff)
- **Secondary**: Electric blue (#0066ff)
- **Accent**: Cyan (#00ffff)
- **Background**: Black (#000000)
- **Text**: White (#ffffff)

### Typography
- **Font**: Geist Sans (primary), Geist Mono (code)
- **Sizes**: Responsive typography scale
- **Weights**: 400, 500, 600, 700, 800, 900

### Animations
- **Fade In**: Smooth opacity transitions
- **Slide Up**: Y-axis movement with easing
- **Scale**: Hover scale effects
- **Glow**: Neon glow effects on hover

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Sections

1. **Hero**: Introduction with animated background
2. **About**: Personal story and education timeline
3. **Skills**: Technical skills with progress bars
4. **Experience**: Professional experience and certifications
5. **Projects**: Featured projects with interactive cards
6. **Achievements**: Accomplishments and activities
7. **Contact**: Contact form and social links

## 🔧 Customization

### Updating Content
- Edit section components in `components/sections/`
- Update personal information in each section
- Modify project data in `projects.tsx`

### Styling
- Update CSS variables in `globals.css`
- Modify Tailwind classes in components
- Add new animations in Framer Motion

### Adding New Sections
1. Create new component in `components/sections/`
2. Import and add to `page.tsx`
3. Update navigation in `navigation.tsx`

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Vercel
```bash
npx vercel
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Swaroop Salian**
- Email: 4al22cs176@gmail.com
- LinkedIn: [swaroopsalian](https://linkedin.com/in/swaroopsalian)
- GitHub: [swaroopSalian](https://github.com/swaroopSalian)

---

Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion
