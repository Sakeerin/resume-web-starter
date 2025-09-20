import React from 'react';

const Projects = ({ projects }) => {
  return (
    <section aria-labelledby="projects-heading" className="py-6 border-b border-resume-border">
      <h2 id="projects-heading" className="text-xl font-semibold mb-3 text-resume-fg">
        Projects
      </h2>
      
      {projects.map((project) => (
        <article key={project.id} className="mb-3 p-3 border border-resume-border rounded-lg bg-white">
          <header className="flex flex-wrap justify-between gap-2 mb-2">
            <h3 className="text-base font-semibold">
              <a 
                href={project.url}
                target="_blank"
                rel="noopener"
                className="text-resume-accent hover:underline"
              >
                {project.name}
              </a>
            </h3>
            <span className="text-sm text-resume-muted">{project.type}</span>
          </header>
          
          <p className="text-sm text-resume-fg mb-2">{project.description}</p>
          
          {project.stack.length > 0 && (
            <p className="text-sm text-resume-muted">
              <strong>Stack:</strong> {project.stack.join(', ')}
            </p>
          )}
        </article>
      ))}
    </section>
  );
};

export default Projects;