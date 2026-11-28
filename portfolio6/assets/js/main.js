/**
 * Portfolio 6: Election War-Room JS
 * Live Election Countdown & Voter Form
 */
document.addEventListener('DOMContentLoaded', () => {
  // Simple Countdown Timer simulation
  let days = 14, hours = 8, minutes = 45, seconds = 30;

  const timerEl = document.getElementById('liveTimer');
  if (timerEl) {
    setInterval(() => {
      seconds--;
      if (seconds < 0) { seconds = 59; minutes--; }
      if (minutes < 0) { minutes = 59; hours--; }
      if (hours < 0) { hours = 23; days--; }

      timerEl.innerHTML = `
        <span class="timer-unit">${days} দিন</span> :
        <span class="timer-unit">${hours} ঘণ্টা</span> :
        <span class="timer-unit">${minutes} মি.</span> :
        <span class="timer-unit">${seconds} সে.</span>
      `;
    }, 1000);
  }

  // Voter Slip Lookup form
  const slipForm = document.getElementById('slipForm');
  if (slipForm) {
    slipForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('আপনার তথ্য গৃহীত হয়েছে। আমাদের কেন্দ্রীয় কন্ট্রোল রুম থেকে কিছুক্ষণের মধ্যে SMS করে আপনার কেন্দ্র ও ভোটার ক্রমিক নম্বর জানিয়ে দেওয়া হবে।');
      slipForm.reset();
    });
  }
});
