/* ═══════════════════════════════════════
   William Leão — Portfolio
   script.js
   ═══════════════════════════════════════ */

/* ─── SMOOTH SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ─── SCROLL REVEAL ─── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.stack-card, .project-card, .value-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

/* ─── FONT GLITCH EFFECT ─── */
const fontFamilies = [
  'Arial', 'Verdana', 'Georgia', 'Times New Roman', 
  'Courier New', 'Brush Script MT', 'Impact', 
  'Trebuchet MS', 'Arial Black', 'Lucida Console',
  'Tahoma', 'Franklin Gothic Medium', 'Palatino'
];

// Armazena a última fonte de cada caractere para evitar repetições
let lastFontIndex = {};

function getRandomFont(excludeLast, elementId) {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * fontFamilies.length);
  } while (excludeLast && lastFontIndex[elementId] === newIndex);
  
  lastFontIndex[elementId] = newIndex;
  return fontFamilies[newIndex];
}

function wrapCharacters(element) {
  const text = element.textContent;
  const chars = text.split('');
  
  element.innerHTML = chars.map(char => {
    if (char.trim() === '') return ' ';
    return `<span class="animated-char" data-original="${char}">${char}</span>`;
  }).join('');
}

function updateFonts() {
  const chars = document.querySelectorAll('.animated-char');
  
  chars.forEach((char, index) => {
    const randomFont = getRandomFont(true, index);
    char.style.fontFamily = `'${randomFont}', monospace`;
    
    // Ajusta peso da fonte para fontes específicas
    if (randomFont === 'Impact' || randomFont === 'Arial Black') {
      char.style.fontWeight = 'bold';
    } else {
      char.style.fontWeight = 'normal';
    }
    
    // Pequena variação de escala para mais dinamismo
    char.style.transform = `scale(${1 + Math.random() * 0.05})`;
    setTimeout(() => {
      if (char) char.style.transform = 'scale(1)';
    }, 100);
  });
  
  // Troca as fontes a cada 200ms
  setTimeout(updateFonts, 1000);
}

// Inicializa o efeito quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
  const heroTitleElements = document.querySelectorAll('.hero-title .normal');
  
  if (heroTitleElements.length > 0) {
    heroTitleElements.forEach(el => {
      wrapCharacters(el);
    });
    updateFonts();
  }
});