/* ═══════════════════════════════════════════════════════════════ */
/* CARROSSEL - JavaScript                                         */
/* ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function() {
  // Inicializar auto-play para cada carrossel
  const carousels = document.querySelectorAll('.portfolio-carousel');
  
  carousels.forEach(carousel => {
    let autoPlayInterval = null;
    
    // Auto-play ao passar o mouse
    carousel.addEventListener('mouseenter', function() {
      startAutoPlay(carousel);
    });
    
    carousel.addEventListener('mouseleave', function() {
      stopAutoPlay(carousel);
    });
  });
});

// Função para mover slides com botões
function moveSlide(button, direction) {
  const carousel = button.closest('.portfolio-carousel');
  const slides = carousel.querySelectorAll('.carousel-slide');
  const indicators = carousel.querySelectorAll('.indicator');
  
  let currentIndex = Array.from(slides).findIndex(slide => 
    slide.classList.contains('active')
  );
  
  let nextIndex = (currentIndex + direction + slides.length) % slides.length;
  
  showSlide(carousel, nextIndex);
  
  // Reiniciar auto-play
  stopAutoPlay(carousel);
  startAutoPlay(carousel);
}

// Função para ir ao slide específico
function currentSlide(indicator, index) {
  const carousel = indicator.closest('.portfolio-carousel');
  showSlide(carousel, index);
  
  // Reiniciar auto-play
  stopAutoPlay(carousel);
  startAutoPlay(carousel);
}

// Função para mostrar um slide específico
function showSlide(carousel, index) {
  const slides = carousel.querySelectorAll('.carousel-slide');
  const indicators = carousel.querySelectorAll('.indicator');
  const counter = carousel.querySelector('.carousel-counter');
  
  // Remover classe ativa de todos os slides
  slides.forEach(slide => slide.classList.remove('active'));
  indicators.forEach(ind => ind.classList.remove('active'));
  
  // Adicionar classe ativa ao slide e indicador desejado
  slides[index].classList.add('active');
  indicators[index].classList.add('active');
  
  // Atualizar contador
  if (counter) {
    const currentCount = counter.querySelector('span:first-child');
    const totalCount = counter.querySelector('span:last-child');
    currentCount.textContent = index + 1;
  }
}

// Função para iniciar auto-play
function startAutoPlay(carousel) {
  const slides = carousel.querySelectorAll('.carousel-slide');
  
  if (slides.length <= 1) return; // Não auto-play se há apenas 1 imagem
  
  let autoPlayInterval = setInterval(() => {
    const currentIndex = Array.from(slides).findIndex(slide => 
      slide.classList.contains('active')
    );
    const nextIndex = (currentIndex + 1) % slides.length;
    showSlide(carousel, nextIndex);
  }, 4000); // Mudar imagem a cada 4 segundos
  
  carousel.autoPlayInterval = autoPlayInterval;
}

// Função para parar auto-play
function stopAutoPlay(carousel) {
  if (carousel.autoPlayInterval) {
    clearInterval(carousel.autoPlayInterval);
    carousel.autoPlayInterval = null;
  }
}

// Navegação com teclado (setas)
document.addEventListener('keydown', function(event) {
  // Verificar se há um carrossel em foco (opcional)
  if (event.key === 'ArrowLeft') {
    const focusedCarousel = document.querySelector('.portfolio-carousel:hover');
    if (focusedCarousel) {
      const prevBtn = focusedCarousel.querySelector('.carousel-prev');
      prevBtn.click();
    }
  } else if (event.key === 'ArrowRight') {
    const focusedCarousel = document.querySelector('.portfolio-carousel:hover');
    if (focusedCarousel) {
      const nextBtn = focusedCarousel.querySelector('.carousel-next');
      nextBtn.click();
    }
  }
});
