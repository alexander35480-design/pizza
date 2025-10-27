// ==================== 1. PRELOADER ====================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.style.opacity = '0';
    preloader.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }, 1500);
});

// Создаем HTML для лоадера
document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  preloader.innerHTML = '<div class="loader"></div>';
});

// ==================== 2. STICKY HEADER ====================
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.classList.add('sticky');
  } else {
    header.classList.remove('sticky');
  }
  
  lastScroll = currentScroll;
});

// ==================== 3. BURGER MENU ====================
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.header-nav');
  const headerActions = document.querySelector('.header-actions');
  
  // Создаем бургер-меню
  const burger = document.createElement('div');
  burger.className = 'burger-menu';
  burger.innerHTML = `
    <div class="burger-line"></div>
    <div class="burger-line"></div>
    <div class="burger-line"></div>
  `;
  
  // Вставляем перед nav (только на мобильных)
  if (window.innerWidth <= 768) {
    nav.parentNode.insertBefore(burger, nav);
  }
  
  // Обработчик клика
  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
  });
  
  // Закрываем меню при клике на ссылку
  const navLinks = document.querySelectorAll('.header-nav__link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      nav.classList.remove('active');
    });
  });
});

// ==================== 4. MODAL LOGIN ====================
const loginBtn = document.getElementById('loginBtn');
const modal = document.getElementById('loginModal');
const modalClose = document.querySelector('.modal-close');
const loginForm = document.querySelector('.login-form');

loginBtn.addEventListener('click', (e) => {
  e.preventDefault();
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
});

modalClose.addEventListener('click', () => {
  modal.classList.remove('show');
  document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
  }
});

// Обработка формы с валидацией
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const inputs = loginForm.querySelectorAll('input');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!input.value) {
      input.classList.add('shake');
      input.style.borderColor = '#ff0000';
      isValid = false;
      
      setTimeout(() => {
        input.classList.remove('shake');
        input.style.borderColor = 'rgba(255, 128, 8, 0.3)';
      }, 500);
    }
  });
  
  if (isValid) {
    alert('Login successful! 🍕');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
    loginForm.reset();
  }
});

// ==================== 5. RIPPLE EFFECT ====================
document.querySelectorAll('.order-now-btn, .login-submit, .events-more-btn').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// ==================== 6. MENU FILTERS ====================
const filterBtns = document.querySelectorAll('.filter-btn');
const pizzaCards = document.querySelectorAll('.pizza-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Убираем active у всех
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filter = btn.textContent.toLowerCase();
    
    // Fade out/in анимация
    pizzaCards.forEach(card => {
      card.classList.add('fade-out');
      
      setTimeout(() => {
        if (filter === 'show all') {
          card.style.display = 'flex';
        } else {
          // Здесь можно добавить data-атрибуты к карточкам для фильтрации
          card.style.display = 'flex'; // Показываем все для демонстрации
        }
        
        card.classList.remove('fade-out');
        card.classList.add('fade-in');
        
        setTimeout(() => card.classList.remove('fade-in'), 500);
      }, 300);
    });
  });
});

// ==================== 7. PIZZA SIZE & QUANTITY ====================
pizzaCards.forEach(card => {
  const sizeBtns = card.querySelectorAll('.size-btn');
  const qtyBtns = card.querySelectorAll('.qty-btn');
  const qtyNumber = card.querySelector('.qty-number');
  const priceElement = card.querySelector('.price');
  
  let basePrice = parseFloat(priceElement.textContent.replace('$', '').replace(',', '.'));
  let currentSize = 28; // Default size
  let quantity = 1;
  
  // Цены по размерам
  const sizePrices = {
    22: basePrice * 0.8,
    28: basePrice,
    33: basePrice * 1.3
  };
  
  // Выбор размера
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      currentSize = parseInt(btn.textContent);
      updatePrice();
    });
  });
  
  // Количество
  qtyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.textContent === '+') {
        quantity++;
      } else if (btn.textContent === '-' && quantity > 1) {
        quantity--;
      }
      
      qtyNumber.textContent = quantity;
      updatePrice();
    });
  });
  
  function updatePrice() {
    const totalPrice = (sizePrices[currentSize] * quantity).toFixed(2);
    priceElement.innerHTML = `${totalPrice}<sup>$</sup>`;
    
    // Анимация цены
    priceElement.style.transform = 'scale(1.1)';
    priceElement.style.color = '#FF8008';
    setTimeout(() => {
      priceElement.style.transform = 'scale(1)';
      priceElement.style.color = 'white';
    }, 300);
  }
});

// ==================== 8. 3D TILT EFFECT ====================
pizzaCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  });
});

// ==================== 9. PARALLAX EFFECT (только картинки) ====================
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  
  if (decorCoffee) decorCoffee.style.transform = `translateY(${scrolled * 0.08}px)`;
  if (decorShawarma) decorShawarma.style.transform = `translateY(${scrolled * -0.12}px) rotate(${scrolled * 0.05}deg)`;
  if (decorEgg) decorEgg.style.transform = `translateY(${scrolled * 0.15}px)`;
  
  // Параллакс для пицц и фри (легкое движение)
  const pizzaHome = document.querySelector('.pizzahome');
  const friesHome = document.querySelector('.frieshome')
  
  if (pizzaHome) pizzaHome.style.transform = `translateY(${scrolled * 0.1}px) rotate(${scrolled * 0.03}deg)`;
  if (friesHome) friesHome.style.transform = `translateY(${scrolled * 0.12}px)`;
  if (pizzaAbout) pizzaAbout.style.transform = `translateY(${scrolled * 0.08}px) rotate(${scrolled * -0.02}deg)`;
  if (friesAbout) friesAbout.style.transform = `translateY(${scrolled * 0.1}px)`;
});

// ==================== 10. FADE-IN ANIMATION для заголовков ====================
const animatedTitles = document.querySelectorAll('.home-text__title, .about-text__title, .events-title');

animatedTitles.forEach((title, index) => {
  title.style.opacity = '0';
  title.style.transform = 'translateY(30px)';
  
  setTimeout(() => {
    title.style.transition = 'all 1s ease';
    title.style.opacity = '1';
    title.style.transform = 'translateY(0)';
  }, 500 + (index * 200));
});

//  11. SCROLL ANIMATIONS 
const animElements = document.querySelectorAll('.pizza-card, .events-card, .about-text__description, .about-image');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

// Сначала скрываем элементы
animElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease';
  observer.observe(el);
});

// ==================== 12. SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ==================== 13. ACTIVE NAV LINK ====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.header-nav__link');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

