// Services Data
const services = [
  { title: 'Свадебный кейтеринг', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5.png' },
  { title: 'Корпоративный кейтеринг', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5-1.png' },
  { title: 'Кейтеринг для частных вечеринок', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5-2.png' },
  { title: 'Обслуживание деловых мероприятий', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5-3.png' },
  { title: 'Кейтеринг на день рождения', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5-4.png' },
  { title: 'Кейтеринг на воде', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5-5.png' },
  { title: 'Новогодний кейтеринг', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5-6.png' },
  { title: 'Кейтеринг на выставку', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5-7.png' },
  { title: 'Доставка в офис', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5-8.png' },
  { title: 'Кейтеринг на дом', image: 'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-5-9.png' }
];

// Workflow Steps
const workflowSteps = [
  {
    number: '1',
    icon: 'https://c.animaapp.com/mi1aws89tHazhT/img/tabler-icon-message.svg',
    title: 'Заявка на сайте',
    description: 'Вы оставляете нам заявку на сайте, рассказывая о своих пожеланиях. Это первый и самый важный шаг к воплощению вашей идеи!'
  },
  {
    number: '2',
    icon: 'https://c.animaapp.com/mi1aws89tHazhT/img/tabler-icon-chef-hat.svg',
    title: 'Подбор меню',
    description: 'Наши специалисты помогут вам выбрать идеальное меню, учитывая все ваши предпочтения, формат мероприятия и количество гостей.'
  },
  {
    number: '3',
    icon: 'https://c.animaapp.com/mi1aws89tHazhT/img/tabler-icon-thumb-up.svg',
    title: 'Согласование',
    description: 'Мы обсуждаем все детали – от меню и напитков до оформления и логистики, чтобы убедиться, что все соответствует вашим ожиданиям.'
  },
  {
    number: '4',
    icon: 'https://c.animaapp.com/mi1aws89tHazhT/img/tabler-icon-file-check.svg',
    title: 'Оформление',
    description: 'Мы позаботимся о создании нужной атмосферы, будь то стильное декорирование столов, выбор посуды или создание уникальной концепции'
  },
  {
    number: '5',
    icon: 'https://c.animaapp.com/mi1aws89tHazhT/img/tabler-icon-truck-delivery.svg',
    title: 'Организация кейтеринга',
    description: 'Финальный штрих – мы берем на себя всю организацию кейтеринга, чтобы ваше событие прошло безупречно, а гости остались довольны.'
  }
];

// Certificates
const certificates = [
  'https://c.animaapp.com/mi1aws89tHazhT/img/1-1-1.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/1-1-1.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/1-1-2.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/1-1-3.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/1-1-5.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/1-1-5.png'
];

// Gallery Images
const galleryImages = [
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-1.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-2.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-3.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-4.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-5.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-6.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-7.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-8.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-9.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-10.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-11.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-12.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-13.png',
  'https://c.animaapp.com/mi1aws89tHazhT/img/rectangle-20-14.png'
];

// FAQ Data
const faqData = [
  {
    question: 'Какие виды блюд доступны?',
    answer: 'Мы предлагаем широкий выбор блюд, включая закуски, горячие блюда, десерты и напитки. В нашем меню есть фуршетные сеты, канапе, салаты, мясные и рыбные деликатесы, а также авторские десерты. Все блюда подбираются с учетом ваших предпочтений и тематики мероприятия.'
  },
  {
    question: 'Сколько времени занимает организация?',
    answer: 'Время организации зависит от масштаба мероприятия. Обычно для небольших событий требуется 3-5 дней, для крупных корпоративов или свадеб - от 2 недель.'
  },
  {
    question: 'Можно ли заказать услуги на выезд за город?',
    answer: 'Да, мы организуем кейтеринг на выезд в Санкт-Петербурге и Ленинградской области. Наша команда готова работать на любых площадках, включая загородные дома, парки и специальные локации.'
  }
];

// Render Services
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  services.forEach((service, index) => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `
      <img src="${service.image}" alt="${service.title}" />
      <div class="service-overlay">
        <h3 class="service-title">${service.title}</h3>
        <button class="service-btn">
          ПОДРОБНЕЕ
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Render Workflow
function renderWorkflow() {
  const grid = document.getElementById('workflowGrid');
  workflowSteps.forEach((step, index) => {
    const card = document.createElement('div');
    card.className = 'workflow-card';
    card.innerHTML = `
      <div class="workflow-header">
        <div class="workflow-icon">
          <img src="${step.icon}" alt="${step.title}" />
        </div>
        <div class="workflow-number">${step.number}</div>
      </div>
      <div class="workflow-content">
        <h3>${step.title}</h3>
        <p>${step.description}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Render Certificates
function renderCertificates() {
  const carousel = document.getElementById('certificatesCarousel');
  certificates.forEach((cert, index) => {
    const card = document.createElement('div');
    card.className = 'certificate-card';
    card.innerHTML = `<img src="${cert}" alt="Certificate ${index + 1}" />`;
    carousel.appendChild(card);
  });
}

// Certificate Carousel Controls
function setupCertificateCarousel() {
  const carousel = document.getElementById('certificatesCarousel');
  const prevBtn = document.getElementById('certPrev');
  const nextBtn = document.getElementById('certNext');

  prevBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: -300, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: 300, behavior: 'smooth' });
  });
}

// Render Gallery
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  galleryImages.forEach((image, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.style.backgroundImage = `url(${image})`;
    grid.appendChild(item);
  });
}

// Render FAQ
function renderFAQ() {
  const list = document.getElementById('faqList');
  faqData.forEach((item, index) => {
    const faqItem = document.createElement('div');
    faqItem.className = 'faq-item';
    if (index === 0) faqItem.classList.add('active');
    
    faqItem.innerHTML = `
      <button class="faq-question">
        ${item.question}
        <div class="faq-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </div>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-content">${item.answer}</div>
      </div>
    `;
    
    const button = faqItem.querySelector('.faq-question');
    button.addEventListener('click', () => {
      const wasActive = faqItem.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
      if (!wasActive) {
        faqItem.classList.add('active');
      }
    });
    
    list.appendChild(faqItem);
  });
}

// Form Submissions
function setupForms() {
  const contactForm = document.getElementById('contactForm');
  const footerForm = document.getElementById('footerForm');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
    contactForm.reset();
  });

  footerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
    footerForm.reset();
  });
}

// Smooth Scroll
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Scroll Animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.service-card, .workflow-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Duplicate Marquee Content
function setupMarquee() {
  const marqueeContent = document.querySelector('.marquee-content');
  const content = marqueeContent.innerHTML;
  marqueeContent.innerHTML = content + content;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  renderWorkflow();
  renderCertificates();
  setupCertificateCarousel();
  renderGallery();
  renderFAQ();
  setupForms();
  setupSmoothScroll();
  setupScrollAnimations();
  setupMarquee();
});
