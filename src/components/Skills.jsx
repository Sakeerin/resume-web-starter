import React from 'react';

const Skills = ({ skills }) => {
  return (
    <section aria-labelledby="skills-heading" className="py-6 border-b border-resume-border">
      <h2 id="skills-heading" className="text-xl font-semibold mb-3 text-resume-fg">
        Skills
      </h2>
      
      <ul className="text-sm text-resume-fg space-y-1 md:columns-2 md:gap-6">
        {Object.entries(skills).map(([category, items]) => (
          <li key={category} className="break-inside-avoid">
            <strong>{category}:</strong> {items.join(', ')}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;