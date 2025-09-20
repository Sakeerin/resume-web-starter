import React from 'react';

const Header = ({ personal }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="border-b border-resume-border bg-resume-card print:border-none" role="banner">
      <div className="container max-w-4xl mx-auto px-5 py-6">
        <h1 className="text-3xl font-bold text-resume-fg mb-1">{personal.name}</h1>
        <p className="text-resume-muted mb-3">{personal.role}</p>
        
        <ul className="flex flex-wrap gap-3 text-sm text-resume-muted list-none p-0 m-0">
          <li>
            <a 
              href={`mailto:${personal.email}`} 
              aria-label="Email"
              className="hover:text-resume-fg hover:border-b hover:border-resume-accent transition-colors"
            >
              {personal.email}
            </a>
          </li>
          <li>
            <a 
              href={`tel:${personal.phone.replace(/\D/g, '')}`}
              aria-label="Phone"
              className="hover:text-resume-fg hover:border-b hover:border-resume-accent transition-colors"
            >
              {personal.phone}
            </a>
          </li>
          <li>{personal.location}</li>
          <li>
            <a 
              href={personal.website}
              rel="me"
              target="_blank"
              className="hover:text-resume-fg hover:border-b hover:border-resume-accent transition-colors"
            >
              {personal.website.replace(/https?:\/\//, '')}
            </a>
          </li>
          <li>
            <a 
              href={personal.linkedin}
              target="_blank"
              rel="me noopener"
              className="hover:text-resume-fg hover:border-b hover:border-resume-accent transition-colors"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a 
              href={personal.github}
              target="_blank"
              rel="me noopener"
              className="hover:text-resume-fg hover:border-b hover:border-resume-accent transition-colors"
            >
              GitHub
            </a>
          </li>
        </ul>
        
        <button 
          onClick={handlePrint}
          className="mt-4 px-3 py-2 border border-resume-border bg-white text-resume-fg rounded-lg hover:border-resume-accent transition-colors cursor-pointer print:hidden"
        >
          Download PDF
        </button>
      </div>
    </header>
  );
};

export default Header;