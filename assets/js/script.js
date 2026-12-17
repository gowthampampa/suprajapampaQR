const documentStyles = document.createElement('link');
documentStyles.rel = 'stylesheet';
documentStyles.href = 'assets/css/document-images.css';
document.head.append(documentStyles);

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const documentImages = document.querySelectorAll('.doc-figure img');
let lastFocusedImage;

function closeImageLightbox() {
  document.querySelector('.image-lightbox')?.remove();
  document.body.style.overflow = '';
  lastFocusedImage?.focus();
}

function openImageLightbox(image) {
  lastFocusedImage = image;
  const lightbox = document.createElement('div');
  lightbox.className = 'image-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Expanded image preview');
  lightbox.innerHTML = `<div class="image-lightbox__content"><img class="image-lightbox__image" src="${image.src}" alt="${image.alt}"><button class="image-lightbox__close" type="button" aria-label="Close image preview">×</button></div>`;

  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeImageLightbox();
  });
  lightbox.querySelector('.image-lightbox__close').addEventListener('click', closeImageLightbox);
  document.body.append(lightbox);
  document.body.style.overflow = 'hidden';
  lightbox.querySelector('.image-lightbox__close').focus();
}

documentImages.forEach(image => {
  image.setAttribute('tabindex', '0');
  image.setAttribute('role', 'button');
  image.setAttribute('aria-label', `${image.alt}. Open larger image`);
  image.addEventListener('click', () => openImageLightbox(image));
  image.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openImageLightbox(image);
    }
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.querySelector('.image-lightbox')) closeImageLightbox();
});

const hygieneStyles = document.createElement('link');
hygieneStyles.rel = 'stylesheet';
hygieneStyles.href = 'assets/css/hygiene-sections.css';
document.head.append(hygieneStyles);

const concernsNumber = document.querySelector('.section-conditions .section-number');
if (concernsNumber) concernsNumber.textContent = '05 / COMMON CONCERNS';
