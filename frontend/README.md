# Frontend Configuration

## Environment Setup

Create a `.env.local` file (optional) with:

```
VITE_API_URL=http://localhost:8000
```

By default, the app connects to `http://localhost:8000`

## Dependencies

Key packages:
- `react@18` - UI library
- `vite` - Build tool
- `tailwindcss` - CSS framework
- `framer-motion` - Animations
- `axios` - HTTP client

## Running the Frontend

### Development Mode
```bash
npm run dev
```
Opens at http://localhost:5173

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── AnimatedBackground.jsx   # Glowing orbs + grid
│   ├── Header.jsx              # Word-reveal hero section
│   ├── CVUploadForm.jsx        # CV input
│   ├── JobDescriptionForm.jsx  # Job details input
│   ├── CoverLetterDisplay.jsx  # Results display
│   └── RevealText.jsx          # Animation component
├── utils/
│   └── api.js                  # API client
├── App.jsx                     # Main app component
├── main.jsx                    # React entry point
└── index.css                   # Global styles
```

## Key Components

### AnimatedBackground
- Renders glowing orbs with Framer Motion
- Grid overlay with moving animation
- Runs on all pages in background

### Header
- Word-by-word reveal animation
- Gradient text effect
- Staggered entrance

### Multi-Step Form
1. Welcome → CV Upload
2. Job Details
3. Cover Letter Result

## Styling

- **Framework**: Tailwind CSS
- **Animations**: Framer Motion
- **Design**: Glass morphism + Gradient
- **Colors**: Purple, Blue, Cyan, Pink gradients

## API Integration

All API calls go through `src/utils/api.js`:

```javascript
import { api } from './utils/api'

// Generate cover letter
const response = await api.generateCoverLetter(
  cvText,
  jobDescription,
  companyName,
  jobTitle
)
```

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Modern browsers with ES6 support

## Performance

- Lazy loading of components
- Optimized animations with GPU acceleration
- Efficient re-renders with React hooks
- Stream responses for long text

## Deployment

### Build Steps
```bash
npm install
npm run build
```

Output in `dist/` folder - deploy as static site

### Hosting Options
- Vercel
- Netlify
- AWS S3 + CloudFront
- Docker container

---
See main README.md for full project documentation.
