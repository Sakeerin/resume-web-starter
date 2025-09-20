import React from 'react';

const Experience = ({ experience }) => {
  return (
    <section aria-labelledby="experience-heading" className="py-6 border-b border-resume-border">
      <h2 id="experience-heading" className="text-xl font-semibold mb-3 text-resume-fg">
        Experience
      </h2>
      
      {experience.map((job) => (
        <article key={job.id} className="mb-3 p-3 border border-resume-border rounded-lg bg-white">
          <header className="flex flex-wrap justify-between gap-2 mb-2">
            <h3 className="text-base font-semibold text-resume-fg">
              {job.title} — {job.company}
            </h3>
            <div className="flex gap-3 text-sm text-resume-muted">
              <span>{job.startDate} — {job.endDate}</span>
              <span>{job.location}</span>
            </div>
          </header>
          
          <ul className="ml-5 mb-2 space-y-1">
            {job.bullets.map((bullet, index) => (
              <li key={index} className="text-sm text-resume-fg">
                {bullet}
              </li>
            ))}
          </ul>
          
          {job.stack.length > 0 && (
            <p className="text-sm text-resume-muted">
              <strong>Stack:</strong> {job.stack.join(', ')}
            </p>
          )}
        </article>
      ))}
    </section>
  );
};

export default Experience;