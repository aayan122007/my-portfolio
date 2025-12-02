<!-- Use this file to provide workspace-specific custom instructions to Copilot. -->

# Japanese-Themed Portfolio Website - Development Guide

This is a modern, responsive portfolio website with a Japanese aesthetic. The project uses vanilla HTML, CSS, and JavaScript with no external framework dependencies.

## Project Overview

- **Type**: Static Website (HTML/CSS/JavaScript)
- **Purpose**: Personal portfolio showcase
- **Target**: Responsive across all device sizes
- **Theme**: Japanese minimalism and elegance

## Project Structure

```
c:\my portfolio\
├── index.html              # Main portfolio page
├── css/
│   └── styles.css         # All styling with CSS variables
├── js/
│   └── script.js          # Interactive features and animations
├── assets/                # Folder for images (to be populated)
├── README.md              # User documentation
└── .github/
    └── copilot-instructions.md  # This file
```

## Key Features

1. **Navigation**: Fixed navbar with smooth scrolling and active link highlighting
2. **Hero Section**: Welcoming headline with decorative animations
3. **About**: Personal introduction with statistics cards
4. **Projects**: Grid of project cards with tech stack tags
5. **Skills**: Organized skill categories
6. **Contact**: Social media and email links
7. **Responsive Design**: Mobile-first approach with breakpoints at 768px and 480px

## Design System

### Color Palette (CSS Variables in :root)
- `--indigo: #2C3E7F` - Primary color
- `--sage: #7A9B8E` - Accent color
- `--sakura: #E8C7D8` - Soft pink accent
- `--cream: #F5F1E8` - Light background
- `--charcoal: #1A1A1A` - Dark text

### Typography
- Serif: `Georgia` (headings)
- Sans-serif: System fonts (body)
- Japanese: `Hiragino Sans` (Japanese text)

## Customization Instructions

### To Update Personal Information:
1. Edit hero section text in `index.html`
2. Update "About Me" content
3. Add project details in the projects grid
4. Update skill lists
5. Change contact links (email, LinkedIn, GitHub, Twitter)
6. Update footer copyright

### To Add Images:
1. Place images in `assets/` folder
2. Update `.project-image` divs with `background-image: url()`
3. Replace placeholder colors with actual images

### To Change Colors:
1. Open `css/styles.css`
2. Modify CSS variables in `:root` selector
3. All colors are centralized for easy theming

## Development Workflow

1. **Edit HTML**: Add content and structure in `index.html`
2. **Style**: Modify `css/styles.css` for appearance
3. **Interact**: Enhance JavaScript in `js/script.js` for interactivity
4. **Test**: Open in browser and verify responsive design
5. **Deploy**: Push to GitHub Pages, Netlify, or your hosting

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled for animations
- Gracefully degrades without animations in older browsers

## Performance Notes

- Minimal JavaScript (no external frameworks)
- CSS animations and transitions for smooth performance
- Optimized for fast page load
- No external fonts loaded (uses system fonts)

## Current Placeholder Content

- Contact email: `your.email@example.com` (replace with actual email)
- Social links: Placeholder URLs (update with real profiles)
- Project images: Gradient placeholders (add real images)
- Profile stats: Example numbers (update as needed)

## Responsive Breakpoints

- **Desktop** (>768px): Full-width layout
- **Tablet** (≤768px): Grid columns reduced, adjusted spacing
- **Mobile** (≤480px): Single column, optimized for touch

## JavaScript Features

1. **Smooth Scrolling**: Navigation links scroll smoothly
2. **Active Link Highlighting**: Highlights current section in nav
3. **Intersection Observer**: Cards animate in on scroll
4. **Page Load Animations**: Hero elements fade in sequence
5. **Hover Effects**: Interactive hover states
6. **Parallax Effect**: Light parallax on hero section

## Next Steps for Users

1. Customize all personal information
2. Add actual project images to `assets/`
3. Update social media and contact links
4. Adjust colors to personal preference
5. Test on different devices
6. Deploy to hosting platform

## Maintenance

- Keep all social media links up to date
- Regularly update project portfolio
- Monitor for broken image links
- Test responsiveness periodically
- Consider adding new sections as portfolio grows

## Future Enhancement Ideas

- Blog section for articles
- Testimonials section
- Dark mode toggle
- Contact form with backend
- Photography portfolio gallery
- Resume download
- Certificate showcase

---

For detailed user documentation, see README.md
