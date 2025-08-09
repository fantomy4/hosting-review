
document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const faqHeader = item.querySelector('.faq-header');

    faqHeader.addEventListener('click', () => {
      const isActive = item.classList.contains('faq-item--active');

      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('faq-item--active');
        }
      });

      if (isActive) {
        item.classList.remove('faq-item--active');
      } else {
        item.classList.add('faq-item--active');
      }
    });
  });
});



document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.querySelector('.hamburger');
    const menu = document.querySelector('.menu');

    if (hamburgerBtn && menu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('is-active');
            menu.classList.toggle('is-open');
        });
    }
});
