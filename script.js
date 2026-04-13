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
'Rubik Glitch',        // Efeito glitch embutido
  'Press Start 2P',      // Pixel art/retro games
  'VT323',               // Terminal retro
  'Wallpoet',            // Estilo futurista
  'Orbitron',            // Tecnológico/espacial
  'Syncopate',           // Moderno/espacial
  'Black Ops One',       // Militar/estilo call of duty
  'Megrim',              // Futurista minimalista
  'Rajdhani',            // Moderno/industrial
  'Gruppo',              // Geométrico/tecnológico
  
  // ===== FONTES DECORATIVAS/ARTÍSTICAS =====
  'Bungee Shade',        // 3D com sombra
  'Bungee Inline',       // Inline 3D
  'Bungee Outline',      // Contorno 3D
  'Monoton',             // Ondulado psicodélico
  'Monofett',            // Estilo LCD digital
  'Geostar Fill',        // Estrelado/cósmico
  'Rampart One',         // 3D inflado
  'Shrikhand',           // Indiano/extravagante
  'Fredoka One',         // Divertido/infantil
  'Luckiest Guy',        // Estilo quadrinhos
  'Bangers',             // Quadrinhos/explosivo
  'Sigmar One',          // Estilo heavy metal
  'Ultra',               // Pesado/impactante
  'Staatliches',         // Pôster alemão
  'Zilla Slab Highlight', // Destaque agressivo
  
  // ===== FONTES GÓTICAS/MISTERIOSAS =====
  'Creepster',           // Terror/zumbi
  'UnifrakturMaguntia',  // Gótica medieval
  'New Rocker',          // Rock/metal
  'Jolly Lodger',        // Pirata/misterioso
  'Mystery Quest',       // Aventura/mistério
  'Emilys Candy',        // Gótica doce
  'Diplomata SC',        // Medieval elegante
  'Gravitas One',        // Pesado/dramático
  
  // ===== FONTES CALIGRÁFICAS/ORGANICAS =====
  'Great Vibes',         // Caligrafia elegante
  'Tangerine',           // Caligrafia fluida
  'Sofia',               // Caligrafia romântica
  'Mr Dafoe',            // Caligrafia artística
  'Cedarville Cursive',  // Escrita manual
  'Shadows Into Light',  // Escrita informal
  'Reenie Beanie',       // Escrita infantil
  'Architects Daughter', // Letra de arquiteto
  'Gloria Hallelujah',   // Escrita vibrante
  'Sriracha',            // Orgânica/asiática
  
  // ===== FONTES CULTURAIS/ÉTNICAS =====
  'East Sea Dokdo',      // Coreana/artística
  'ZCOOL KuaiLe',        // Chinesa/divertida
  'DotGothic16',         // Japonesa/retro
  'Hanalei Fill',        // Havaiana/tropical
  'Henny Penny',         // Grotesca/divertida
  
  // ===== FONTES RETRO/VINTAGE =====
  'Special Elite',       // Máquina de escrever
  'Fredericka the Great', // Art déco vintage
  'Emblema One',         // Retro quadrinho
  'Ruslan Display',      // Russa/artística
  'Mountains of Christmas', // Natalina/vintage
  
  // ===== FONTES LÚDICAS/DIFERENTES =====
  'Oi',                  // Redonda/minimalista
  'Rubik Marker Hatch',  // Marcador rabiscado
  'Knewave',             // Ondulada psicodélica
  'Chango',              // Divertida/redonda
  'Iceberg',             // Geométrica fresca
  'Smokum',              // Estilo cowboy
  'Yellowtail',          // Casual/descontraída
  'Lobster',             // Clássica arredondada
  'Righteous',           // Impactante/curvas
  'Amatic SC',           // Capital fina
  'Train One',           // Estilo trem/industrial
  'Rochester'            // Vintage/elegante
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
    }, 1000);
  });
  
  // Troca as fontes a cada 200ms
  setTimeout(updateFonts, 1000);
}

// Inicializa o efeito quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
  // Carrega dinamicamente as fontes usadas no glitch effect
  const fontUrl = "https://fonts.googleapis.com/css2?" + fontFamilies.map(f => `family=${f.replace(/ /g, '+')}`).join('&') + "&display=swap";
  const link = document.createElement('link');
  link.href = fontUrl;
  link.rel = 'stylesheet';
  document.head.appendChild(link);

  const heroTitleElements = document.querySelectorAll('.hero-title .normal');
  
  if (heroTitleElements.length > 0) {
    heroTitleElements.forEach(el => {
      wrapCharacters(el);
    });
    updateFonts();
  }
});