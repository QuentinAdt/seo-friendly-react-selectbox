# SEO-friendly React Selectbox

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://reactjs.org/)
[![Headless UI](https://img.shields.io/badge/Headless%20UI-1.7-green.svg)](https://headlessui.com/)

A React selectbox (dropdown) component optimized for SEO using progressive enhancement. Ensures navigation links are accessible to search engine crawlers without requiring JavaScript execution.

## ✨ Features

- 🔍 **SEO-Optimized**: Links are present in static HTML, crawlable by search engines
- ♿ **Accessible**: Works without JavaScript (CSS fallback) with full keyboard navigation
- 🎨 **Modern UI**: Interactive dropdown with smooth animations using Headless UI
- 🚀 **SPA Navigation**: Seamless client-side routing with React Router
- 📦 **Zero Duplication**: Single source of truth in static HTML
- 🎯 **TypeScript**: Fully typed for better developer experience
- 📱 **Responsive**: Works on all screen sizes

## 🚀 Quick Start

### Installation

```bash
npm install react react-dom react-router-dom @headlessui/react
npm install -D @types/react @types/react-dom typescript
```

### Basic Setup

1. **Add static HTML structure** in your `index.html`:

```html
<!DOCTYPE html>
<html lang="en" class="no-js">
  <head>
    <!-- ... -->
  </head>
  <body>
    <!-- SEO: Static navigation list for crawlers -->
    <nav id="static-nav">
      <ul id="static-nav-ul">
        <li><a href="/page-1">2025-11</a></li>
        <li><a href="/page-2">2025-10</a></li>
        <li><a href="/page-3">2025-09</a></li>
      </ul>
    </nav>
    
    <div id="root"></div>
    <script type="module" src="/src/index.tsx"></script>
  </body>
</html>
```

2. **Initialize JavaScript detection** in `src/index.tsx`:

```tsx
// Remove no-js and add js-enabled
document.documentElement.classList.remove('no-js');
document.documentElement.classList.add('js-enabled');
if (document.body) {
  document.body.classList.add('js-enabled');
}
```

3. **Configure React Router** in `src/App.tsx`:

```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StaticListEnhancer } from './components/StaticListEnhancer';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/page-1" element={<Page1 />} />
        <Route path="/page-2" element={<Page2 />} />
        <Route path="/page-3" element={<Page3 />} />
      </Routes>
    </BrowserRouter>
  );
}
```

4. **Use the component** in your pages:

```tsx
import { StaticListEnhancer } from '../components/StaticListEnhancer';

export const Page1 = () => {
  return (
    <div className="page-container">
      <div className="selectbox-wrapper">
        <StaticListEnhancer />
      </div>
      {/* Your page content */}
    </div>
  );
};
```

## 📖 Usage Examples

### Basic Implementation

```tsx
import { StaticListEnhancer } from './components/StaticListEnhancer';

function MyPage() {
  return (
    <div>
      <StaticListEnhancer />
      <h1>My Page Content</h1>
    </div>
  );
}
```

### With Custom Styling

The component uses CSS classes that can be customized. Main classes:

- `.RN_nkDrPzfCWPYA3` - Main button
- `._StbYcJ5SBjzfcRG` - Button text
- `.dropdown-nav` - Dropdown container
- `.dropdown-link` - Dropdown items

```css
.RN_nkDrPzfCWPYA3 {
  padding: 0 3.750px;
  font-size: 15.00px;
  line-height: 2.00;
  border-radius: 10.00px;
  background-color: #1a1a1a;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Custom Static List ID

If you need a different ID for the static list:

1. Update `index.html`:
```html
<ul id="my-custom-id">
```

2. Update `StaticListEnhancer.tsx`:
```tsx
const staticNavUl = document.querySelector('#my-custom-id');
```

## 🏗️ Architecture

### Progressive Enhancement Flow

```
Static HTML (index.html)
    ↓
<ul><li><a> list visible to crawlers
    ↓
JavaScript detects JS presence
    ↓
Adds "js-enabled" class to document
    ↓
React component reads static DOM
    ↓
Extracts data (label, path)
    ↓
Renders interactive dropdown with Headless UI
    ↓
Hides static list via CSS
```

### Component Structure

- **StaticListEnhancer**: Main component that reads DOM and renders dropdown
- **Headless UI Menu**: Provides accessible dropdown functionality
- **React Router Link**: Handles SPA navigation

## 📚 API Reference

### StaticListEnhancer Component

**Props**: None (reads from static HTML)

**Behavior**:
- Automatically extracts options from `#static-nav-ul`
- Detects active route using React Router's `useLocation`
- Renders interactive dropdown with Headless UI
- Handles SPA navigation

**Returns**: `null` if static list not found or no valid options

### Required HTML Structure

```html
<nav id="static-nav">
  <ul id="static-nav-ul">
    <li><a href="/path">Label</a></li>
    <!-- More items -->
  </ul>
</nav>
```

**Constraints**:
- `<ul>` must have ID `static-nav-ul`
- Links must be directly inside `<li>`
- `href` attributes must contain valid paths

## 🎨 Customization

### Styling

All styles are in `src/styles/selectbox.css`. Key customizable properties:

```css
.RN_nkDrPzfCWPYA3 {
  padding: 0 3.750px;        /* Button padding */
  font-size: 15.00px;         /* Font size */
  line-height: 2.00;           /* Line height */
  border-radius: 10.00px;     /* Border radius */
  background-color: #1a1a1a;  /* Background color */
  border: 1px solid rgba(255, 255, 255, 0.1); /* Border */
}
```

### CSS Variables

The component uses CSS variables defined in `src/styles/App.css`:

```css
:root {
  --theme-text-primary: #fff;
  --theme-color-primary: #fff;
  --theme-font-family-main: "RTL United Text", Arial, sans-serif;
}
```

## 🔍 SEO & Accessibility

### SEO Benefits

- ✅ Links present in HTML source (crawlable without JS)
- ✅ Semantic HTML structure
- ✅ Proper link hierarchy
- ✅ No JavaScript dependency for crawlers

### Accessibility Features

- ✅ Works without JavaScript (CSS fallback)
- ✅ Full keyboard navigation support
- ✅ ARIA attributes (`aria-haspopup`, `aria-expanded`)
- ✅ Screen reader compatible
- ✅ Focus management

### Testing SEO

1. **View Source**: Check that `<nav id="static-nav">` is present
2. **Disable JavaScript**: Verify static list is visible and functional
3. **Crawler Simulation**: Use tools like Google Search Console

## 🧪 Development

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📋 Requirements

- React 18.2+
- React Router DOM 6.20+
- Headless UI 1.7+
- TypeScript 5.2+ (for TypeScript projects)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📖 Detailed Documentation

For comprehensive technical specifications, architecture details, and implementation guide, see [PRD.md](PRD.md).

## 🙏 Acknowledgments

- [Headless UI](https://headlessui.com/) for accessible UI components
- [React Router](https://reactrouter.com/) for SPA navigation
- Progressive Enhancement principles

## 📞 Support

If you have questions or need help, please open an issue on GitHub.

---

**Made with ❤️ for better SEO and accessibility**

