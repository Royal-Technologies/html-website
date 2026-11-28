/**
 * Portfolio 4: Youth & Tech Representative (English) JS
 */
document.addEventListener('DOMContentLoaded', () => {
  const hotlineForm = document.getElementById('techHotlineForm');
  if (hotlineForm) {
    hotlineForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your inquiry / proposal has been logged with the Youth Policy Council. Our team will get back to you shortly.');
      hotlineForm.reset();
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      item.classList.toggle('active');
    });
  });
});
