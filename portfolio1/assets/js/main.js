/**
 * Portfolio 1: National Statesman / MP Theme
 * Interactive JavaScript for Navigation, Counters, Project Filtering, and Forms
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });

    // Close mobile nav when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
      });
    });
  }

  // 2. Sticky Navbar & Active Section Tracking
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Spy for nav links
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetLink = document.querySelector(`.nav-links a[href*="${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        if (targetLink) targetLink.classList.add('active');
      } else {
        if (targetLink) targetLink.classList.remove('active');
      }
    });
  });

  // 3. Project Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 4. Animated Counters for Development Stats
  const counterElements = document.querySelectorAll('.counter-number');
  let countersStarted = false;

  const startCounters = () => {
    counterElements.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 2000;
      const stepTime = 25;
      const totalSteps = duration / stepTime;
      const increment = target / totalSteps;
      let currentVal = 0;

      const timer = setInterval(() => {
        currentVal += increment;
        if (currentVal >= target) {
          counter.textContent = prefix + target.toLocaleString('bn-BD') + suffix;
          clearInterval(timer);
        } else {
          counter.textContent = prefix + Math.floor(currentVal).toLocaleString('bn-BD') + suffix;
        }
      }, stepTime);
    });
  };

  const counterSection = document.querySelector('.counter-section');
  if (counterSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          startCounters();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(counterSection);
  }

  // 5. Grievance / Complaint Submission Form
  const grievanceForm = document.getElementById('grievanceForm');
  const formSuccess = document.getElementById('formSuccess');

  if (grievanceForm) {
    grievanceForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('citizenName').value.trim();
      const phone = document.getElementById('citizenPhone').value.trim();
      const union = document.getElementById('citizenUnion').value.trim();
      const category = document.getElementById('grievanceCategory').value;
      const details = document.getElementById('grievanceDetails').value.trim();

      if (!name || !phone || !details) {
        alert('অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং সমস্যার বিবরণ লিখুন।');
        return;
      }

      // WhatsApp redirection option
      const waMessage = `*নাগরিক অভিযোগ / আবেদন*\n\nনাম: ${name}\nফোন: ${phone}\nএলাকা/ইউনিয়ন: ${union}\nবিষয়: ${category}\n\nবিবরণ: ${details}`;
      const waUrl = `https://wa.me/8801700000000?text=${encodeURIComponent(waMessage)}`;

      if (formSuccess) {
        formSuccess.style.display = 'block';
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Clear form
      grievanceForm.reset();

      // Ask if user wants to open WhatsApp
      setTimeout(() => {
        if (confirm('আপনার অভিযোগ নথিভুক্ত হয়েছে! আপনি কি এটি প্রার্থীর এমপি হেল্পলাইন WhatsApp-এ পাঠাতে চান?')) {
          window.open(waUrl, '_blank');
        }
      }, 500);
    });
  }

  // 6. Volunteer Registration Form
  const volunteerForm = document.getElementById('volunteerForm');
  if (volunteerForm) {
    volunteerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('অভিনন্দন! আপনার স্বেচ্ছাসেবক নিবন্ধন সফলভাবে সম্পন্ন হয়েছে। আমাদের নির্বাচন সমন্বয় টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।');
      volunteerForm.reset();
    });
  }
});
