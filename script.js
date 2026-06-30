// Seleção de elementos do menu e das seções
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section');
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-links');

// Ativa o menu hambúrguer em telas menores
menuToggle?.addEventListener('click', () => {
  const isOpen = navList.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Fecha o menu ao clicar em um link
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Marca o item ativo conforme a seção visível na página
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const target = link.getAttribute('href')?.replace('#', '');
          link.classList.toggle('active', target === entry.target.id);
        });
      }
    });
  },
  {
    threshold: 0.4,
  }
);

sections.forEach((section) => observer.observe(section));

// Anima elementos ao rolar
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Atualiza o ano no rodapé
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
