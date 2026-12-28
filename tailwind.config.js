/* Tailwind build config (replaces the former runtime Play CDN + inline config in every page).
   Rebuild after changing classes in HTML/JS:  npm install  &&  npm run build:css
   Output: assets/css/tailwind.css (loaded by every page before premium.css). */
module.exports = {
  content: ['./*.html', './en/*.html', './**/index.html', './assets/js/*.js', './cookie-consent.js', '!./node_modules/**'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        poppins: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        samt: {
          navy: '#0f1d27',         // Refined Rhine navy
          navyDark: '#0a141b',     // Ink page background
          card: '#12222d',         // Elevated surface
          cardHover: '#172a37',
          blue: '#2ea3f2',         // Brand cerulean — primary action colour
          blueHover: '#1b8ad6',
          green: '#c9a96e',        // Accent: champagne gold (brand lime was #8dc63f)
          greenHover: '#b8975b',
          gold: '#c9a96e',
          ivory: '#f6f2ea',
          border: 'rgba(255, 255, 255, 0.08)',
          borderSubtle: 'rgba(255, 255, 255, 0.06)'
        }
      }
    }
  }
};
