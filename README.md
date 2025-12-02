# Japanese-Themed Portfolio Website

A modern, elegant portfolio website inspired by Japanese aesthetic principles including minimalism, balance, and attention to detail.

## 🎨 Features

- **Elegant Japanese Design**: Traditional color palette inspired by Japanese culture
- **Responsive Layout**: Mobile-first, responsive design that works on all devices
- **Smooth Navigation**: Smooth scrolling and intuitive navigation
- **Modern Animations**: Subtle animations and transitions for better UX
- **Interactive Elements**: Hover effects and scroll-triggered animations
- **SEO Optimized**: Proper HTML structure and semantic markup
- **Fast Performance**: Optimized CSS and minimal JavaScript

## 📁 Project Structure

```
c:\my portfolio\
├── index.html           # Main HTML file
├── css\
│   └── styles.css      # All styles with Japanese aesthetic
├── js\
│   └── script.js       # Interactive features and animations
├── assets\             # Folder for images and media (to be added)
└── README.md           # This file
```

## 🎯 Sections

### 1. **Navigation Bar**
- Fixed navigation with smooth scroll
- Japanese and English branding
- Active link highlighting

### 2. **Hero Section**
- Large welcoming headline
- Call-to-action button
- Decorative animated circles

### 3. **About Section**
- Personal introduction
- Statistics cards (experience, projects, clients)
- Professional background

### 4. **Projects Section**
- Featured project cards
- Project descriptions and tech stacks
- Hover animations

### 5. **Skills Section**
- Organized skill categories
- Frontend, Backend, Design, and Tools
- Interactive hover effects

### 6. **Contact Section**
- Contact description
- Email and social media links
- Dark themed section

### 7. **Footer**
- Copyright information
- Japanese aesthetic touch

## 🎨 Color Palette

- **Sakura (Pink)**: `#E8C7D8`
- **Indigo**: `#2C3E7F` (Primary)
- **Charcoal**: `#1A1A1A` (Dark text)
- **Cream**: `#F5F1E8` (Background)
- **Sage (Green)**: `#7A9B8E` (Accent)
- **Rust (Brown)**: `#A65628` (Secondary accent)

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - it's a static website

### Installation

1. **Clone or Download** the portfolio files to your local machine
2. **Open** `index.html` in your web browser
3. **Customize** with your own information (see below)

## ✏️ Customization Guide

### Update Personal Information

**In `index.html`:**

1. **Navigation Logo**
   ```html
   <span class="logo-jp">ポートフォリオ</span> <!-- Change Japanese text -->
   <span class="logo-en">Portfolio</span>      <!-- Change English text -->
   ```

2. **Hero Section**
   ```html
   <h1 class="hero-title">Welcome</h1>
   <p class="hero-subtitle">Creative Developer & Designer</p>
   <p class="hero-description">Your description here</p>
   ```

3. **About Section**
   - Replace the placeholder text with your bio
   - Update statistics (Years Experience, Projects, Clients)

4. **Projects Section**
   - Update project titles, descriptions, and technologies
   - Replace placeholder images in `assets/` folder

5. **Contact Section**
   ```html
   <a href="mailto:your.email@example.com">Email</a>
   <a href="https://your-linkedin.com">LinkedIn</a>
   <a href="https://your-github.com">GitHub</a>
   ```

6. **Footer**
   ```html
   <p>&copy; 2025 Your Name. All rights reserved.</p>
   ```

### Add Project Images

1. Place image files in the `assets/` folder
2. Update the `.project-image` divs with actual images:
   ```html
   <div class="project-image" style="background-image: url('assets/project1.jpg');"></div>
   ```

### Customize Colors

In `css/styles.css`, modify the CSS variables in the `:root` selector:

```css
:root {
    --sakura: #E8C7D8;      /* Main accent color */
    --indigo: #2C3E7F;      /* Primary color */
    --sage: #7A9B8E;        /* Secondary accent */
    --cream: #F5F1E8;       /* Background */
    /* ... more colors ... */
}
```

### Add More Projects

Copy the project card template and add to the `.projects-grid`:

```html
<div class="project-card">
    <div class="project-image placeholder"></div>
    <div class="project-content">
        <h3 class="project-title">Project Title</h3>
        <p class="project-description">Description</p>
        <div class="project-tags">
            <span class="tag">Technology</span>
        </div>
    </div>
</div>
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints for:
- **Desktop**: Full-width layout
- **Tablet** (≤768px): Adjusted grid columns
- **Mobile** (≤480px): Single column layout, optimized spacing

## ✨ Features Explained

### Smooth Scrolling
- Navigation links smoothly scroll to sections
- Keyboard-friendly and accessible

### Animations
- Hero elements fade in on page load
- Cards slide up when they come into view
- Hover effects on interactive elements

### Performance
- Minimal JavaScript for fast load times
- CSS-based animations for smooth performance
- Optimized image loading (placeholder colors)

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with variables and animations
- **JavaScript (ES6)**: Interactive features without frameworks
- **Responsive Design**: Mobile-first approach

## 📈 Future Enhancements

Consider adding:
- Blog section for articles
- Testimonials carousel
- Dark mode toggle
- Real project images
- Contact form with backend
- Accessibility improvements
- PWA (Progressive Web App) features

## 🌐 Deployment

To deploy your portfolio:

1. **GitHub Pages**
   - Push to a GitHub repository
   - Enable GitHub Pages in settings
   - Your site will be live at `yourusername.github.io/repository-name`

2. **Netlify**
   - Drag and drop the folder to Netlify
   - Get instant deployment

3. **Vercel**
   - Connect your Git repository
   - Auto-deploy on push

4. **Traditional Hosting**
   - Upload files via FTP to your hosting provider
   - Point your domain to the server

## 📝 Notes

- Replace `your.email@example.com` with your actual email
- Update all social media links with your profiles
- Add project images to the `assets/` folder
- The Japanese text (ポートフォリオ = Portfolio) is for aesthetic purposes and can be customized

## 🎓 Learning Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS-Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)
- [Web Design Trends](https://www.smashingmagazine.com/)

## 📄 License

Feel free to use this portfolio template for your personal use. Please credit the original design if you modify and share it.

## 💬 Support

For questions or issues:
1. Check the HTML comments in the code
2. Review the CSS variables for customization
3. Check browser console for any JavaScript errors

---

**Enjoy building your portfolio! 🚀**

ポートフォリオの作成をお楽しみください！
