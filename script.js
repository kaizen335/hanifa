// Mobile Navigation Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Animated Impact Counters
const counters = document.querySelectorAll('.counter');

const animateCounters = () => {
  counters.forEach((counter) => {
    const target = Number(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = `${target}${suffix}`;
        clearInterval(timer);
      } else {
        counter.textContent = `${Math.floor(current)}${suffix}`;
      }
    }, stepTime);
  });
};

const statsSection = document.querySelector('.stats-bar');
let countersAnimated = false;

if (statsSection) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersAnimated) {
          animateCounters();
          countersAnimated = true;
        }
      });
    },
    { threshold: 0.4 }
  );
  observer.observe(statsSection);
}

// Video Modal Lightbox
const videoModal = document.getElementById('video-modal');
const modalIframe = document.getElementById('modal-iframe');
const modalClose = document.getElementById('modal-close');
const modalBackdrop = document.getElementById('modal-backdrop');

const openVideo = (videoId) => {
  if (!videoModal || !modalIframe) return;
  modalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  videoModal.classList.add('open');
  videoModal.setAttribute('aria-hidden', 'false');
};

const closeVideo = () => {
  if (!videoModal || !modalIframe) return;
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
  modalIframe.src = '';
};

document.querySelectorAll('[data-video-id]').forEach((el) => {
  el.addEventListener('click', () => {
    const videoId = el.getAttribute('data-video-id');
    if (videoId) openVideo(videoId);
  });
});

if (modalClose) modalClose.addEventListener('click', closeVideo);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeVideo);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeVideo();
});

// Pledge Form Handling (Client-side Demo)
const joinForm = document.getElementById('join-form');
const formFeedback = document.getElementById('form-feedback');
const pledgeCounter = document.getElementById('pledge-counter');

if (joinForm && formFeedback && pledgeCounter) {
  joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('full-name').value.trim();
    const ward = document.getElementById('ward').value.trim();

    if (!name || !ward) return;

    const currentCount = parseInt(pledgeCounter.textContent.replace(/,/g, ''), 10) || 1428;
    pledgeCounter.textContent = (currentCount + 1).toLocaleString();

    formFeedback.textContent = `Asante, ${name}! Your support from ${ward} has been recorded.`;
    joinForm.reset();
  });
}
