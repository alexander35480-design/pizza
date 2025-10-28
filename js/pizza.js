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

// ==================== 13. СОЗДАНИЕ ПЛАВНОГО КРУЖКА ====================
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.header-nav');
  const navLinks = document.querySelectorAll('.header-nav__link');
  
  // Создаем кружок
  const dot = document.createElement('div');
  dot.className = 'nav-dot';
  nav.appendChild(dot);
  
  // Функция для перемещения кружка
  function moveDot(link) {
    const linkRect = link.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    
    // Вычисляем позицию относительно nav
    const leftPosition = linkRect.left - navRect.left + (linkRect.width / 2);
    
    dot.style.left = `${leftPosition}px`;
    dot.classList.add('active');
  }
  
  // Инициализация при загрузке
  const activeLink = document.querySelector('.header-nav__link.active');
  if (activeLink) {
    setTimeout(() => moveDot(activeLink), 100);
  }
  
  // Обновляем позицию при скролле
  const sections = document.querySelectorAll('section[id]');
  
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
        moveDot(link);
      }
    });
  });
  
  // Клик по ссылке
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      moveDot(link);
    });
  });
  
  // Пересчет при ресайзе окна
  window.addEventListener('resize', () => {
    const activeLink = document.querySelector('.header-nav__link.active');
    if (activeLink) {
      moveDot(activeLink);
    }
  });
});

// ==================== 14. ACTIVE NAV LINK с плавным кружком ====================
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


// Инициализация при загрузке
window.addEventListener('load', () => {
  const activeLink = document.querySelector('.header-nav__link.active');
  if (activeLink) {
    activeLink.classList.add('active');
  }
});

// ==================== PIZZA CATCH GAME ====================
const startGameBtn = document.getElementById('startGameBtn');
const pizzaGameModal = document.getElementById('pizzaGameModal');
const closeGameBtn = document.getElementById('closeGameBtn');
const startGamePlayBtn = document.getElementById('startGamePlayBtn');
const restartGameBtn = document.getElementById('restartGameBtn');
const gameArea = document.getElementById('gameArea');
const player = document.getElementById('player');
const gameInstructions = document.getElementById('gameInstructions');
const gameOver = document.getElementById('gameOver');

let score = 0;
let timeLeft = 30;
let lives = 3;
let gameActive = false;
let gameInterval;
let timerInterval;
let playerPosition = 50; // процент от ширины
let playerSpeed = 3;
let fallingSpeed = 3;

// Открытие игры
startGameBtn.addEventListener('click', (e) => {
  e.preventDefault();
  pizzaGameModal.classList.add('show');
  document.body.style.overflow = 'hidden';
});

// Закрытие игры
closeGameBtn.addEventListener('click', () => {
  pizzaGameModal.classList.remove('show');
  document.body.style.overflow = 'auto';
  stopGame();
  resetGame();
});

// Закрытие по клику вне
pizzaGameModal.addEventListener('click', (e) => {
  if (e.target === pizzaGameModal) {
    pizzaGameModal.classList.remove('show');
    document.body.style.overflow = 'auto';
    stopGame();
    resetGame();
  }
});

// Старт игры
startGamePlayBtn.addEventListener('click', startGame);
restartGameBtn.addEventListener('click', () => {
  resetGame();
  startGame();
});

function startGame() {
  gameInstructions.style.display = 'none';
  gameOver.style.display = 'none';
  gameActive = true;
  score = 0;
  timeLeft = 30;
  lives = 3;
  playerPosition = 50;
  fallingSpeed = 3; // СБРОС СКОРОСТИ
  
  updateStats();
  
  // Таймер
  timerInterval = setInterval(() => {
    timeLeft--;
    updateStats();
    
    if (timeLeft <= 0) {
      endGame(true); // ПОБЕДА!
    }
  }, 1000);
  
  // Спавн объектов
  gameInterval = setInterval(spawnItem, 1000);
}

function stopGame() {
  gameActive = false;
  clearInterval(gameInterval);
  clearInterval(timerInterval);
  
  // Удаляем все падающие объекты
  document.querySelectorAll('.falling-item').forEach(item => item.remove());
}

function resetGame() {
  score = 0;
  timeLeft = 30;
  lives = 3;
  playerPosition = 50;
  gameActive = false;
  
  player.style.left = '50%';
  updateStats();
  
  gameInstructions.style.display = 'block';
  gameOver.style.display = 'none';
}

function endGame(isWin = false) {
  stopGame();
  document.getElementById('finalScore').textContent = score;
  
  const gameOverTitle = gameOver.querySelector('h2');
  const gameOverText = gameOver.querySelector('p');
  
  if (isWin) {
    gameOverTitle.textContent = '🎉 YOU WIN! 🎉';
    gameOverTitle.style.color = '#4CAF50';
    gameOverText.innerHTML = `Amazing! Your Score: <span id="finalScore">${score}</span><br><span style="color: #4CAF50; font-size: 16px;">You survived all 30 seconds!</span>`;
  } else {
    gameOverTitle.textContent = 'GAME OVER!';
    gameOverTitle.style.color = '#FF8008';
    gameOverText.innerHTML = `Your Score: <span id="finalScore">${score}</span><br><span style="color: #ff4444; font-size: 16px;">Better luck next time!</span>`;
  }
  
  gameOver.style.display = 'block';
}

function updateStats() {
  document.getElementById('scoreValue').textContent = score;
  document.getElementById('timeValue').textContent = timeLeft;
  
  // Красный цвет когда мало времени
  const timeElement = document.getElementById('timeValue');
  if (timeLeft <= 10) {
    timeElement.style.color = '#ff4444';
    timeElement.style.animation = 'pulse 0.5s ease-in-out infinite';
  } else if (timeLeft <= 20) {
    timeElement.style.color = '#ffaa00';
  } else {
    timeElement.style.color = 'white';
    timeElement.style.animation = 'none';
  }
  
  // Жизни с цветом
  const livesElement = document.getElementById('livesValue');
  livesElement.textContent = '❤️'.repeat(Math.max(0, lives));
  
  if (lives === 1) {
    livesElement.style.animation = 'shake 0.3s infinite';
  } else {
    livesElement.style.animation = 'none';
  }
}

// Всплывающие очки
function createScorePopup(x, y) {
  const popup = document.createElement('div');
  popup.className = 'score-popup';
  popup.textContent = '+10';
  popup.style.left = x + 'px';
  popup.style.top = y + 'px';
  
  gameArea.appendChild(popup);
  
  setTimeout(() => popup.remove(), 1000);
}

function spawnItem() {
  if (!gameActive) return;
  
  const item = document.createElement('div');
  item.className = 'falling-item';
  
  // 70% шанс пиццы, 30% бомбы
  const isPizza = Math.random() > 0.3;
  item.textContent = isPizza ? '🍕' : '💣';
  item.dataset.type = isPizza ? 'pizza' : 'bomb';
  
  // Случайная позиция по X
  const randomX = Math.random() * 90 + 5; // от 5% до 95%
  item.style.left = randomX + '%';
  
  // Случайная скорость падения
  const duration = (Math.random() * 2 + fallingSpeed) + 's';
  item.style.animationDuration = duration;
  
  gameArea.appendChild(item);
  
  // Проверка столкновения
  const checkCollision = setInterval(() => {
    if (!gameActive || !document.body.contains(item)) {
      clearInterval(checkCollision);
      return;
    }
    
    const itemRect = item.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();
    
    // Проверка пересечения
    if (
      itemRect.bottom >= playerRect.top &&
      itemRect.top <= playerRect.bottom &&
      itemRect.right >= playerRect.left &&
      itemRect.left <= playerRect.right
    ) {
      clearInterval(checkCollision);
      if (item.dataset.type === 'pizza') {
  // ... существующий код ...
  playVisualSound('pizza');
} else {
  // ... существующий код ...
  playVisualSound('bomb');
}
      
    if (item.dataset.type === 'pizza') {
        // Поймали пиццу
        score += 10;
        item.style.animation = 'none';
        item.style.fontSize = '70px';
        item.style.transition = 'all 0.3s ease';
        
        // Анимация "взрыва" пиццы
        item.style.transform = 'scale(1.5) rotate(360deg)';
        item.style.opacity = '0';
        
        setTimeout(() => item.remove(), 300);
        
        // Звуковой эффект (визуальный)
        player.style.transform = 'translateX(-50%) scale(1.2)';
        setTimeout(() => {
          player.style.transform = 'translateX(-50%) scale(1)';
        }, 200);
        
        // Создаем эффект "+10"
        createScorePopup(itemRect.left, itemRect.top);
        
      } else {
        // Попали бомбой
        lives--;
        
        // Эффект "взрыва" бомбы
        item.textContent = '💥';
        item.style.fontSize = '80px';
        item.style.animation = 'none';
        
        setTimeout(() => item.remove(), 300);
        
        // Эффект тряски
        player.style.animation = 'shake 0.3s';
        gameArea.style.animation = 'shake 0.3s';
        
        setTimeout(() => {
          player.style.animation = '';
          gameArea.style.animation = '';
        }, 300);
        
        if (lives <= 0) {
          endGame(false); // ПОРАЖЕНИЕ
        }
      }
      updateStats();
    }
    
    // Удаляем если упал
    if (itemRect.top > window.innerHeight) {
      clearInterval(checkCollision);
      item.remove();
    }
  }, 50);
}

// Управление игроком
let keys = {};

document.addEventListener('keydown', (e) => {
  if (!gameActive) return;
  keys[e.key] = true;
  
  if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
    playerPosition = Math.max(5, playerPosition - playerSpeed);
  }
  if (keys['ArrowRight'] || keys['d'] || keys['D']) {
    playerPosition = Math.min(95, playerPosition + playerSpeed);
  }
  
  player.style.left = playerPosition + '%';
});

document.addEventListener('keyup', (e) => {
  keys[e.key] = false;
});

// Управление на мобильных (touch)
let touchStartX = 0;

gameArea.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
});

gameArea.addEventListener('touchmove', (e) => {
  if (!gameActive) return;
  e.preventDefault();
  
  const touchX = e.touches[0].clientX;
  const diff = touchX - touchStartX;
  
  playerPosition += diff / 10;
  playerPosition = Math.max(5, Math.min(95, playerPosition));
  
  player.style.left = playerPosition + '%';
  touchStartX = touchX;
});

// Увеличение сложности со временем
setInterval(() => {
  if (gameActive && fallingSpeed > 1.5) {
    fallingSpeed -= 0.1;
  }
}, 10000);

// Визуальный "звук" при ловле пиццы
function playVisualSound(type) {
  const sound = document.createElement('div');
  sound.className = 'visual-sound';
  sound.textContent = type === 'pizza' ? '🍕' : '💥';
  sound.style.position = 'absolute';
  sound.style.top = '50%';
  sound.style.left = '50%';
  sound.style.transform = 'translate(-50%, -50%)';
  sound.style.fontSize = '100px';
  sound.style.opacity = '0';
  sound.style.zIndex = '1000';
  sound.style.pointerEvents = 'none';
  sound.style.animation = 'soundPulse 0.5s ease-out';
  
  gameArea.appendChild(sound);
  setTimeout(() => sound.remove(), 500);
}