# Threadly - Slack Automation Bot

A beautiful, modern landing page for Threadly - a Slack automation bot that helps teams organize, sync, and manage their conversations efficiently.

## 🚀 Features

- ✨ Beautiful animated gradient background
- 🎨 Modern UI with glassmorphism effects
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Fast performance with Vite
- 🔗 Direct Slack OAuth integration
- 🎬 Smooth animations and transitions
- 📊 Feature showcase with custom SVG illustrations

## 📦 Tech Stack

- **React** - UI library
- **Vite** - Build tool
- **CSS3** - Styling with animations
- **SVG** - Custom illustrations

## 🛠️ Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🚀 Deployment

### Deploy to Netlify

#### Method 1: Using Git (Recommended)

1. **Initialize Git**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <github-url>
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to https://app.netlify.com
   - Click "New site from Git"
   - Select GitHub and your repository
   - Build settings are pre-configured in `netlify.toml`
   - Click "Deploy"

#### Method 2: Using Netlify CLI

1. **Install Netlify CLI**

   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

#### Method 3: Manual Deployment

1. **Build the project**

   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `dist` folder to https://app.netlify.com

### Environment Variables

No environment variables are required for this project. The Slack OAuth link is configured in the button click handler.

## 📁 Project Structure

```
frontend/
├── public/              # Static assets (SVG images)
├── src/
│   ├── App.jsx         # Main React component
│   ├── main.jsx        # Entry point
│   └── styles.css      # Global styles and animations
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
└── netlify.toml        # Netlify configuration
```

## 🎨 Customization

### Change Slack OAuth Link

Edit `src/App.jsx` and update the `handleAddBot` function:

```javascript
const handleAddBot = () => {
  window.location.href = "YOUR_SLACK_OAUTH_URL";
};
```

### Modify Colors

Edit `src/styles.css` and update the gradient colors in:

- `.hero-section` background
- `@keyframes gradientShift`
- Linear gradients in SVG files

### Update Content

Edit `src/App.jsx` to modify:

- Title and subtitle
- Feature descriptions
- CTA text

## 📱 Mobile Responsiveness

The site is fully responsive with breakpoints at:

- **Desktop:** 1024px+
- **Tablet:** 768px - 1024px
- **Mobile:** < 768px

## ✅ Performance

- Optimized SVG illustrations
- CSS animations instead of JavaScript
- Efficient Vite bundling
- Minimal dependencies

## 🔒 Security

The `netlify.toml` includes security headers:

- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy

## 📝 License

MIT License

## 🤝 Support

For issues or questions, please create an issue in the repository.

---

**Happy deploying! 🎉**
