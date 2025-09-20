// Simple enhancements
(function () {
  const yearEl = document.getElementById('year');
  const updatedEl = document.getElementById('updated');
  const printBtn = document.getElementById('printBtn');

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  if (updatedEl) updatedEl.textContent = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short' });
  if (printBtn) printBtn.addEventListener('click', () => window.print());
})();
