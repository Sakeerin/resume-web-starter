import React from 'react';

const Summary = ({ summary }) => {
  return (
    <section aria-labelledby="summary-heading" className="py-6 border-b border-resume-border">
      <h2 id="summary-heading" className="text-xl font-semibold mb-3 text-resume-fg">
        Summary
      </h2>
      <p className="text-sm text-resume-fg leading-relaxed">
        {summary}
      </p>
    </section>
  );
};

export default Summary;