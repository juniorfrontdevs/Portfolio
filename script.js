const navLinks = document.querySelectorAll('.nav a');
const sections = [...document.querySelectorAll('main section, footer')];
const avatarButton = document.querySelector('.avatar-wrap');
const modal = document.querySelector('[data-profile-modal]');
const closeButton = document.querySelector('.modal-close');
const brandVideo = document.querySelector('#brandVideo');
const videoToggle = document.querySelector('.video-toggle');
const videoLabel = document.querySelector('.video-label');

let userPausedVideo = false;

function setActiveLink() {
  const scrollPosition = window.scrollY + 160;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    if (id && scrollPosition >= top && scrollPosition < bottom) {
      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('is-active', href === `#${id}` || href === `index.html#${id}`);
      });
    }
  });
}

function openProfileModal() {
  if (!modal || !closeButton) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  closeButton.focus();
}

function closeProfileModal() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (avatarButton) avatarButton.focus();
}

function updateVideoLabel() {
  if (!brandVideo || !videoLabel) return;
  if (brandVideo.paused) {
    videoLabel.textContent = 'Tap video to play';
  } else if (brandVideo.muted) {
    videoLabel.textContent = 'Tap video for sound';
  } else {
    videoLabel.textContent = 'Tap video to pause';
  }
}

function playVideo() {
  if (!brandVideo) return;
  brandVideo.loop = true;
  brandVideo.play().catch(() => {
    if (videoLabel) videoLabel.textContent = 'Tap video to play';
  });
  updateVideoLabel();
}

function pauseVideo() {
  if (!brandVideo) return;
  brandVideo.pause();
  updateVideoLabel();
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

if (avatarButton) avatarButton.addEventListener('click', openProfileModal);
if (closeButton) closeButton.addEventListener('click', closeProfileModal);
if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeProfileModal();
  });
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) closeProfileModal();
});

if (brandVideo && videoToggle) {
  brandVideo.muted = true;
  brandVideo.loop = true;
  brandVideo.volume = 1;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
        if (!userPausedVideo) playVideo();
      } else {
        pauseVideo();
      }
    });
  }, { threshold: [0, 0.45, 0.75] });

  observer.observe(brandVideo);

  videoToggle.addEventListener('click', () => {
    if (brandVideo.paused) {
      userPausedVideo = false;
      brandVideo.muted = false;
      playVideo();
    } else if (brandVideo.muted) {
      brandVideo.muted = false;
      brandVideo.volume = 1;
      updateVideoLabel();
    } else {
      userPausedVideo = true;
      pauseVideo();
    }
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });
window.addEventListener('load', setActiveLink);

// CV Download Modal
const cvOpenButton = document.querySelector('[data-open-cv]');
const cvModal = document.querySelector('[data-cv-modal]');
const cvCloseButton = document.querySelector('[data-close-cv]');
const cvDoneButton = document.querySelector('[data-done-cv]');
const cvDownloadLink = document.querySelector('[data-download-cv]');
const toastMessage = document.querySelector('[data-toast]');
const copyButtons = document.querySelectorAll('[data-copy-target]');

function openCvModal() {
  if (!cvModal) return;
  cvModal.classList.add('is-open');
  cvModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeCvModal() {
  if (!cvModal) return;
  cvModal.classList.remove('is-open');
  cvModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function showCvToast() {
  if (!toastMessage) return;
  toastMessage.classList.add('is-visible');
  window.setTimeout(() => {
    toastMessage.classList.remove('is-visible');
  }, 3500);
}

if (cvOpenButton) {
  cvOpenButton.addEventListener('click', openCvModal);
}

if (cvCloseButton) {
  cvCloseButton.addEventListener('click', closeCvModal);
}

if (cvModal) {
  cvModal.addEventListener('click', (event) => {
    if (event.target === cvModal) closeCvModal();
  });
}

if (cvDownloadLink) {
  cvDownloadLink.addEventListener('click', () => {
    window.setTimeout(() => {
      closeCvModal();
      showCvToast();
    }, 400);
  });
}

if (cvDoneButton) {
  cvDoneButton.addEventListener('click', closeCvModal);
}

copyButtons.forEach((button) => {
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.getAttribute('data-copy-target'));
    if (!target) return;
    const text = target.textContent.trim();

    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied';
    } catch (error) {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Selected';
    }

    window.setTimeout(() => {
      button.textContent = 'Copy';
    }, 1800);
  });
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && cvModal && cvModal.classList.contains('is-open')) {
    closeCvModal();
  }
});
