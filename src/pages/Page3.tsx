import { StaticListEnhancer } from '../components/StaticListEnhancer';
import '../styles/pages.css';

export const Page3 = () => {
  return (
    <div className="page-container">
      <h1>Page 3 - September 2025</h1>
      <p>This is the third page accessible via the SEO-friendly selectbox.</p>
      <div className="selectbox-wrapper">
        <StaticListEnhancer />
      </div>
      <div className="content">
        <h2>Content Section</h2>
        <p>
          This page demonstrates how the selectbox works with React Router for SPA navigation.
          The links are present in the HTML source code (index.html), making them crawlable by search engines without JavaScript.
        </p>
      </div>
    </div>
  );
};

