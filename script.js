const carousels = document.querySelectorAll('[data-carousel]');

carousels.forEach((carousel) => {
  const track = carousel.querySelector('.carousel-track');
  const items = Array.from(track.children);
  const prev = carousel.querySelector('.carousel-prev');
  const next = carousel.querySelector('.carousel-next');
  let page = 0;

  function itemsPerPage() {
    return 2;
  }

  function maxPage() {
    return Math.max(0, Math.ceil(items.length / itemsPerPage()) - 1);
  }

  function update() {
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    const itemWidth = items[0].getBoundingClientRect().width;
    const moveBy = (itemWidth + gap) * itemsPerPage();
    track.style.transform = `translateX(-${page * moveBy}px)`;
  }

  prev?.addEventListener('click', () => {
    page = page <= 0 ? maxPage() : page - 1;
    update();
  });

  next?.addEventListener('click', () => {
    page = page >= maxPage() ? 0 : page + 1;
    update();
  });

  window.addEventListener('resize', update);
});

document.querySelectorAll('.video-card').forEach((card) => {
  const videoId = card.dataset.video;
  const button = card.querySelector('button');

  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${videoId}?rel=0`;
    iframe.title = 'Depoimento de aluno Método Mais Service';
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    card.innerHTML = '';
    card.appendChild(iframe);
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
