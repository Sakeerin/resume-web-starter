import React from 'react';

const Footer = ({ name }) => {
  const currentYear = new Date().getFullYear();
  const lastUpdated = new Date().toLocaleDateString(undefined, { 
    year: 'numeric', 
    month: 'short' 
  });

  return (
    <footer className="container max-w-4xl mx-auto px-5 py-6 text-resume-muted" role="contentinfo">
      <small>
        © {currentYear} {name}. Last updated <time>{lastUpdated}</time>.
      </small>
    </footer>
  );
};

export default Footer;