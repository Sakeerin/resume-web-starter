import React from 'react';

const Education = ({ education }) => {
  return (
    <section aria-labelledby="education-heading" className="py-6 border-b border-resume-border last:border-b-0">
      <h2 id="education-heading" className="text-xl font-semibold mb-3 text-resume-fg">
        Education
      </h2>
      
      {education.map((edu) => (
        <article key={edu.id} className="mb-3 p-3 border border-resume-border rounded-lg bg-white">
          <header className="flex flex-wrap justify-between gap-2 mb-2">
            <h3 className="text-base font-semibold text-resume-fg">
              {edu.degree} — {edu.university}
            </h3>
            <div className="flex gap-3 text-sm text-resume-muted">
              <span>{edu.startDate} — {edu.endDate}</span>
              <span>{edu.location}</span>
            </div>
          </header>
          
          {edu.details && (
            <p className="text-sm text-resume-fg">{edu.details}</p>
          )}
        </article>
      ))}
    </section>
  );
};

export default Education;