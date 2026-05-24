  const carousel = document.querySelector('.services__carousel');
  const btnLeft = document.querySelector('.services__arrow--left');
  const btnRight = document.querySelector('.services__arrow--right');

  const scrollAmount = 1000;

  function updateArrows() {
    const maxScrollLeft =
      carousel.scrollWidth - carousel.clientWidth;

    btnLeft.disabled = carousel.scrollLeft <= 0;
    btnRight.disabled = carousel.scrollLeft >= maxScrollLeft - 1;
  }

  btnLeft.addEventListener('click', () => {
    carousel.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  });

  btnRight.addEventListener('click', () => {
    carousel.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  });

  carousel.addEventListener('scroll', updateArrows);
  window.addEventListener('resize', updateArrows);

  // Estado inicial
  updateArrows();