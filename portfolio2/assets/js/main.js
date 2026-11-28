/**
 * Portfolio 2: Smart City Mayor Dashboard JS
 */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Nav Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }

  // Helpdesk Form Submit
  const helpdeskForm = document.getElementById('helpdeskForm');
  if (helpdeskForm) {
    helpdeskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('আপনার অভিযোগ/আবেদন মেয়রের ডিজিটাল হেল্পডেস্কে জমা হয়েছে। ট্র্যাকিং আইডি SMS এর মাধ্যমে পাঠানো হবে।');
      helpdeskForm.reset();
    });
  }

  // Quick Service Filter / Search
  const searchInput = document.getElementById('serviceSearch');
  const serviceCards = document.querySelectorAll('.service-card');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      serviceCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const desc = card.querySelector('p').textContent.toLowerCase();
        if (title.includes(query) || desc.includes(query)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
});
