/* ==========================================================================
   CSS ANIMATIONS PLAYGROUND - BEHAVIOR CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. TAB NAVIGATION SYSTEM
     ========================================================================== */
  const navButtons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.category-section');
  const heroTitle = document.getElementById('hero-title');
  const heroDesc = document.getElementById('hero-desc');

  // Descriptions for each category to keep page contextual and dynamic
  const categoryHeaders = {
    'tab-buttons': {
      title: 'Elevate Web Interfaces with Fluid Motion',
      desc: 'Explore curated micro-interactions, 3D transformations, and state transitions, or craft your own in our real-time interactive playground.'
    },
    'tab-cards': {
      title: 'Tactile 3D Dimensional Layouts',
      desc: 'Introduce visual depth and feedback to grid tiles using coordinate tracking, perspective, and rotating card faces.'
    },
    'tab-loaders': {
      title: 'Engaging Progress Indicators',
      desc: 'Design beautiful, organic loaders, skeletal shimmers, and compound rotating structures to make waiting states delight users.'
    },
    'tab-text': {
      title: 'Dynamic Narrative Typography',
      desc: 'Craft text reveals, chromatic glitch systems, and shifting gradient strokes using advanced CSS clipping masks and keyframes.'
    },
    'tab-playground': {
      title: 'Interactive Animation Laboratory',
      desc: 'Tweak durations, delays, scale factors, and easing cubic-bezier curves visually. Extract the clean CSS instantly.'
    }
  };

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      // Update active nav button
      navButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Update active section with a brief fade transition
      sections.forEach(sec => sec.classList.remove('active'));
      const activeSection = document.getElementById(targetTab);
      activeSection.classList.add('active');

      // Update hero text based on category
      const headerMeta = categoryHeaders[targetTab];
      if (headerMeta) {
        heroTitle.textContent = headerMeta.title;
        heroDesc.textContent = headerMeta.desc;
      }
    });
  });

  // Logo click returns to default tab (Buttons)
  document.getElementById('logo-trigger').addEventListener('click', () => {
    navButtons[0].click();
  });


  /* ==========================================================================
     2. 3D AND COORDINATE-TRACKING INTERACTION SHADER HANDLERS
     ========================================================================== */
  
  // A. Glow Reveal Coordinate Tracker
  const glowTrackers = document.querySelectorAll('.JS-glow-tracker');
  glowTrackers.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--glow-x', `${x}px`);
      card.style.setProperty('--glow-y', `${y}px`);
    });
  });

  // B. 3D Card Tilt Canvas
  const tiltCards = document.querySelectorAll('.JS-tilt');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      // Get mouse position relative to center of card
      const mouseX = e.clientX - rect.left - (width / 2);
      const mouseY = e.clientY - rect.top - (height / 2);
      
      // Calculate rotation degree (max 15 degrees tilt)
      const rotateX = -12 * (mouseY / (height / 2));
      const rotateY = 12 * (mouseX / (width / 2));
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  });

  // C. Magnetic Pull Micro-Interaction
  const magneticBtns = document.querySelectorAll('.JS-magnetic');
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      // Center coordinates
      const cx = rect.left + width / 2;
      const cy = rect.top + height / 2;
      
      // Distance vectors
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      
      // Translate elements by a fraction of the distance (max 15px pull)
      const pullX = dx * 0.35;
      const pullY = dy * 0.35;
      
      btn.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.03)`;
    });
    
    btn.style.transition = 'transform 0.1s ease-out';
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0) scale(1)';
      btn.style.transition = 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)';
    });
  });


  /* ==========================================================================
     3. INTERACTIVE PLAYGROUND CUSTOMIZER LAB
     ========================================================================== */
  const pgBox = document.getElementById('pg-box');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const ctrlDuration = document.getElementById('ctrl-duration');
  const ctrlDelay = document.getElementById('ctrl-delay');
  const ctrlScale = document.getElementById('ctrl-scale');
  const ctrlRotate = document.getElementById('ctrl-rotate');
  const ctrlTranslate = document.getElementById('ctrl-translate');
  const ctrlTiming = document.getElementById('ctrl-timing');

  // Value readouts
  const valDuration = document.getElementById('val-duration');
  const valDelay = document.getElementById('val-delay');
  const valScale = document.getElementById('val-scale');
  const valRotate = document.getElementById('val-rotate');
  const valTranslate = document.getElementById('val-translate');
  
  // Custom Sliders containers
  const groupScale = document.getElementById('group-scale');
  const groupRotate = document.getElementById('group-rotate');
  const groupTranslate = document.getElementById('group-translate');

  const codeOutput = document.getElementById('code-output');

  let activePreset = 'pulse';

  const presetsConfig = {
    pulse: {
      name: 'pg-pulse',
      showScale: true,
      showRotate: false,
      showTranslate: false,
      cssVariable: '--pg-scale'
    },
    spin: {
      name: 'pg-spin',
      showScale: false,
      showRotate: true,
      showTranslate: false,
      cssVariable: '--pg-rotate'
    },
    float: {
      name: 'pg-float',
      showScale: false,
      showRotate: false,
      showTranslate: true,
      cssVariable: '--pg-translate-y'
    },
    shake: {
      name: 'pg-shake',
      showScale: false,
      showRotate: false,
      showTranslate: false
    },
    flip: {
      name: 'pg-flip',
      showScale: false,
      showRotate: true,
      showTranslate: false,
      cssVariable: '--pg-rotate-y'
    },
    glow: {
      name: 'pg-glow',
      showScale: false,
      showRotate: false,
      showTranslate: false
    }
  };

  function updatePlayground() {
    const config = presetsConfig[activePreset];
    const duration = parseFloat(ctrlDuration.value);
    const delay = parseFloat(ctrlDelay.value);
    const timing = ctrlTiming.value;

    // Update slider label numbers
    valDuration.textContent = `${duration.toFixed(1)}s`;
    valDelay.textContent = `${delay.toFixed(1)}s`;

    // Manage variable configurations
    let variableCss = '';
    pgBox.style.animation = 'none';
    
    // Trigger paint reflow to restart animation smoothly
    void pgBox.offsetWidth;

    if (config.showScale) {
      groupScale.style.display = 'flex';
      const scale = parseFloat(ctrlScale.value);
      valScale.textContent = `${scale.toFixed(2)}x`;
      pgBox.style.setProperty('--pg-scale', scale);
      variableCss = `\n  <span class="css-prop">--pg-scale</span>: <span class="css-val">${scale}</span>;`;
    } else {
      groupScale.style.display = 'none';
    }

    if (config.showRotate) {
      groupRotate.style.display = 'flex';
      const rotate = parseInt(ctrlRotate.value);
      valRotate.textContent = `${rotate}°`;
      if (activePreset === 'flip') {
        pgBox.style.setProperty('--pg-rotate-y', `${rotate}deg`);
        variableCss = `\n  <span class="css-prop">--pg-rotate-y</span>: <span class="css-val">${rotate}deg</span>;`;
      } else {
        pgBox.style.setProperty('--pg-rotate', `${rotate}deg`);
        variableCss = `\n  <span class="css-prop">--pg-rotate</span>: <span class="css-val">${rotate}deg</span>;`;
      }
    } else {
      groupRotate.style.display = 'none';
    }

    if (config.showTranslate) {
      groupTranslate.style.display = 'flex';
      const trans = parseInt(ctrlTranslate.value);
      valTranslate.textContent = `${trans}px`;
      pgBox.style.setProperty('--pg-translate-y', `${trans}px`);
      variableCss = `\n  <span class="css-prop">--pg-translate-y</span>: <span class="css-val">${trans}px</span>;`;
    } else {
      groupTranslate.style.display = 'none';
    }

    // Set preview styles
    pgBox.style.animationName = config.name;
    pgBox.style.animationDuration = `${duration}s`;
    pgBox.style.animationDelay = `${delay}s`;
    pgBox.style.animationTimingFunction = timing;
    pgBox.style.animationIterationCount = 'infinite';

    // Format output CSS code string
    const codeString = `<span class="css-selector">.playground-box</span> {${variableCss}
  <span class="css-prop">animation</span>: <span class="css-val">${config.name} ${duration}s ${timing} ${delay}s infinite</span>;
}`;
    
    codeOutput.innerHTML = codeString;
  }

  // Bind Preset buttons click
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activePreset = btn.getAttribute('data-preset');
      updatePlayground();
    });
  });

  // Bind event listeners to input elements
  [ctrlDuration, ctrlDelay, ctrlScale, ctrlRotate, ctrlTranslate, ctrlTiming].forEach(elem => {
    elem.addEventListener('input', updatePlayground);
  });

  // Call initially to render playground elements
  updatePlayground();


  /* ==========================================================================
     4. CODE MODAL & DYNAMIC CARD TEMPLATE DICTIONARY
     ========================================================================== */
  
  // Database containing HTML and CSS snippets for every single showcase card.
  const codeRepository = {
    'btn-magnetic': {
      title: 'Magnetic Shift Button',
      html: `<button class="btn-magnetic JS-magnetic">Pull Me</button>`,
      css: `/* CSS Variables & Styling */
.btn-magnetic {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: white;
  border: none;
  padding: 0.85rem 1.75rem;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
  transition: box-shadow 0.2s, transform 0.15s ease-out;
}

.btn-magnetic:hover {
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.5);
}

/* JavaScript (Attach to matching elements) */
/*
const btn = document.querySelector('.JS-magnetic');
btn.addEventListener('mousemove', (e) => {
  const rect = btn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = e.clientX - cx;
  const dy = e.clientY - cy;
  btn.style.transform = \`translate(\${dx * 0.35}px, \${dy * 0.35}px) scale(1.03)\`;
});
btn.addEventListener('mouseleave', () => {
  btn.style.transform = 'translate(0, 0) scale(1)';
});
*/`
    },
    'btn-border-draw': {
      title: 'Corner Border Draw Interaction',
      html: `<button class="btn-border-draw">Draw Frame</button>`,
      css: `.btn-border-draw {
  background: transparent;
  color: #f8fafc;
  border: none;
  padding: 0.85rem 1.75rem;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  position: relative;
  z-index: 1;
}

.btn-border-draw::before,
.btn-border-draw::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border-radius: 8px;
  box-sizing: border-box;
}

.btn-border-draw::before {
  border: 2px solid rgba(255, 255, 255, 0.06);
}

.btn-border-draw::after {
  border: 2px solid #06b6d4;
  clip-path: polygon(0 0, 0 0, 0 0, 0 0);
  transition: clip-path 0.5s cubic-bezier(0.19, 1, 0.22, 1);
}

.btn-border-draw:hover::after {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}`
    },
    'btn-glow-ripple': {
      title: 'Neon Glow Ripple Button',
      html: `<button class="btn-glow-ripple">Glow Wave</button>`,
      css: `.btn-glow-ripple {
  background: #1e1b4b;
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #c084fc;
  padding: 0.85rem 1.75rem;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-glow-ripple::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: rgba(236, 72, 153, 0.2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.6s ease-out, height 0.6s ease-out;
}

.btn-glow-ripple:hover {
  border-color: #ec4899;
  box-shadow: 0 0 20px rgba(236, 72, 153, 0.35);
  color: #fff;
}

.btn-glow-ripple:hover::before {
  width: 300px;
  height: 300px;
}`
    },
    'btn-arrow-reveal': {
      title: 'Slide Arrow Reveal Button',
      html: `<button class="btn-arrow-reveal">
  <span>Next Step</span>
  <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
</button>`,
      css: `.btn-arrow-reveal {
  background: #1e293b;
  color: #f8fafc;
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 0.85rem 1.75rem;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  overflow: hidden;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-arrow-reveal span {
  transition: transform 0.2s;
}

.btn-arrow-reveal svg {
  width: 16px;
  height: 16px;
  stroke: #06b6d4;
  stroke-width: 2.5;
  fill: none;
  transform: translateX(-10px);
  opacity: 0;
  transition: transform 0.2s, opacity 0.2s;
}

.btn-arrow-reveal:hover {
  background: #0f172a;
  border-color: #06b6d4;
  padding-right: 1.5rem;
  padding-left: 2rem;
}

.btn-arrow-reveal:hover span {
  transform: translateX(3px);
}

.btn-arrow-reveal:hover svg {
  transform: translateX(0);
  opacity: 1;
}`
    },
    'card-3d': {
      title: '3D Tilt Canvas Card',
      html: `<div class="card-perspective">
  <div class="card-3d JS-tilt">
    <span class="card-sub">DIMENSIONAL</span>
    <h4 class="card-title">3D TILT</h4>
  </div>
</div>`,
      css: `.card-perspective {
  perspective: 1000px;
  width: 100%;
}

.card-3d {
  width: 100%;
  height: 160px;
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  transform-style: preserve-3d;
  transition: transform 0.15s ease-out, border-color 0.2s;
}

.card-3d:hover {
  border-color: #8b5cf6;
}

.card-title {
  transform: translateZ(30px);
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
}

.card-sub {
  transform: translateZ(15px);
  font-size: 0.8rem;
  color: #94a3b8;
}

/* JavaScript logic: */
/*
const card = document.querySelector('.JS-tilt');
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const mouseX = e.clientX - rect.left - (rect.width / 2);
  const mouseY = e.clientY - rect.top - (rect.height / 2);
  card.style.transform = \`rotateX(\${-12 * (mouseY / (rect.height / 2))}deg) rotateY(\${12 * (mouseX / (rect.width / 2))}deg)\`;
});
card.addEventListener('mouseleave', () => {
  card.style.transform = 'rotateX(0deg) rotateY(0deg)';
});
*/`
    },
    'card-glow-reveal': {
      title: 'Neon Radial Glow Hover Card',
      html: `<div class="card-glow-reveal JS-glow-tracker">
  <h4>Neon Grid</h4>
  <p>Track cursor illumination</p>
</div>`,
      css: `.card-glow-reveal {
  width: 100%;
  height: 160px;
  background: #0f172a;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 1.5rem;
  position: relative;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.35s ease;
}

.card-glow-reveal::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle 100px at var(--glow-x, 50%) var(--glow-y, 50%), rgba(236, 72, 153, 0.15), transparent 80%);
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}

.card-glow-reveal:hover {
  border-color: #ec4899;
}

.card-glow-reveal:hover::after {
  opacity: 1;
}

/* JavaScript logic: */
/*
const card = document.querySelector('.JS-glow-tracker');
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--glow-x', \`\${e.clientX - rect.left}px\`);
  card.style.setProperty('--glow-y', \`\${e.clientY - rect.top}px\`);
});
*/`
    },
    'card-flip': {
      title: '3D Rotation Card Flip',
      html: `<div class="card-flip-container">
  <div class="card-flip-inner">
    <div class="card-front">
      <h4>Front Side</h4>
    </div>
    <div class="card-back">
      <h4>Back Side</h4>
    </div>
  </div>
</div>`,
      css: `.card-flip-container {
  perspective: 1000px;
  width: 100%;
  height: 160px;
}

.card-flip-inner {
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  transform-style: preserve-3d;
  cursor: pointer;
}

.card-flip-container:hover .card-flip-inner {
  transform: rotateY(180deg);
}

.card-front, .card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card-front {
  background: #0f172a;
}

.card-back {
  background: #1e293b;
  color: #06b6d4;
  transform: rotateY(180deg);
  border-color: rgba(6, 182, 212, 0.3);
}`
    },
    'card-depth': {
      title: 'Parallax Depth Hover Card',
      html: `<div class="card-depth">
  <div class="card-depth-image">🌌</div>
  <div class="card-depth-content">
    <h5>Deep Space</h5>
  </div>
</div>`,
      css: `.card-depth {
  width: 100%;
  height: 160px;
  background: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.card-depth-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, #1e1b4b, #311042);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 1;
}

.card-depth-content {
  position: absolute;
  bottom: -40px;
  left: 0;
  width: 100%;
  padding: 1rem;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  opacity: 0;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 2;
}

.card-depth:hover .card-depth-image {
  transform: translateY(-20px) scale(1.05);
}

.card-depth:hover .card-depth-content {
  transform: translateY(-40px);
  opacity: 1;
}`
    },
    'loader-skeleton': {
      title: 'Skeleton Shimmer Loading Effect',
      html: `<div class="skeleton-box"></div>`,
      css: `.skeleton-box {
  width: 100%;
  height: 120px;
  background: #0f172a;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
}

.skeleton-box::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transform: translateX(-100%);
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.03) 20%,
    rgba(255, 255, 255, 0.08) 60%,
    rgba(255, 255, 255, 0) 100%
  );
  animation: shimmer 1.6s infinite linear;
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}`
    },
    'loader-liquid': {
      title: 'Liquid Morphing Sphere Loader',
      html: `<div class="liquid-orb"></div>`,
      css: `.liquid-orb {
  width: 80px;
  height: 80px;
  background: linear-gradient(45deg, #8b5cf6, #ec4899);
  border-radius: 50%;
  box-shadow: 0 0 25px rgba(139, 92, 246, 0.35);
  animation: morph-liquid 4s infinite ease-in-out;
}

@keyframes morph-liquid {
  0%, 100% {
    border-radius: 42% 56% 70% 30% / 45% 45% 55% 55%;
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    border-radius: 70% 30% 52% 48% / 60% 40% 60% 40%;
    transform: translate(5px, -5px) rotate(120deg);
  }
  66% {
    border-radius: 30% 70% 40% 60% / 40% 60% 40% 60%;
    transform: translate(-5px, 5px) rotate(240deg);
  }
}`
    },
    'loader-grid': {
      title: 'Morphing Scale Grid Loader',
      html: `<div class="morph-grid">
  <div class="grid-dot"></div>
  <div class="grid-dot"></div>
  <div class="grid-dot"></div>
  <div class="grid-dot"></div>
  <div class="grid-dot"></div>
  <div class="grid-dot"></div>
  <div class="grid-dot"></div>
  <div class="grid-dot"></div>
  <div class="grid-dot"></div>
</div>`,
      css: `.morph-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  width: 60px;
  height: 60px;
}

.grid-dot {
  background: #06b6d4;
  border-radius: 50%;
  animation: grid-bounce 1.2s infinite ease-in-out;
}

.grid-dot:nth-child(1) { animation-delay: 0s; }
.grid-dot:nth-child(2) { animation-delay: 0.1s; }
.grid-dot:nth-child(3) { animation-delay: 0.2s; }
.grid-dot:nth-child(4) { animation-delay: 0.1s; }
.grid-dot:nth-child(5) { animation-delay: 0.2s; }
.grid-dot:nth-child(6) { animation-delay: 0.3s; }
.grid-dot:nth-child(7) { animation-delay: 0.2s; }
.grid-dot:nth-child(8) { animation-delay: 0.3s; }
.grid-dot:nth-child(9) { animation-delay: 0.4s; }

@keyframes grid-bounce {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(0.3);
    opacity: 0.3;
    border-radius: 0%;
    background-color: #8b5cf6;
  }
}`
    },
    'loader-orbit': {
      title: 'Dual Orbit Speed Spinner',
      html: `<div class="spinner-container">
  <div class="orbit-outer"></div>
  <div class="orbit-inner"></div>
</div>`,
      css: `.spinner-container {
  position: relative;
  width: 70px;
  height: 70px;
}

.orbit-outer, .orbit-inner {
  position: absolute;
  border: 3px solid transparent;
  border-radius: 50%;
}

.orbit-outer {
  width: 100%;
  height: 100%;
  border-top-color: #ec4899;
  border-bottom-color: #8b5cf6;
  animation: spin-clockwise 1.5s infinite linear;
}

.orbit-inner {
  top: 15px;
  left: 15px;
  width: 40px;
  height: 40px;
  border-left-color: #06b6d4;
  border-right-color: #10b981;
  animation: spin-counter-clockwise 1s infinite linear;
}

@keyframes spin-clockwise {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes spin-counter-clockwise {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(-360deg); }
}`
    },
    'text-typewriter': {
      title: 'Terminal Steps Typewriter Effect',
      html: `<div class="text-typewriter">System initialized...</div>`,
      css: `.text-typewriter {
  font-family: monospace;
  font-size: 1.1rem;
  border-right: 3px solid #06b6d4;
  white-space: nowrap;
  overflow: hidden;
  width: 0;
  animation: 
    type 3.5s steps(18, end) infinite,
    blink-caret 0.75s step-end infinite;
}

@keyframes type {
  0%, 100% { width: 0; }
  50%, 80% { width: 100%; }
}

@keyframes blink-caret {
  from, to { border-color: transparent }
  50% { border-color: #06b6d4; }
}`
    },
    'text-gradient-wave': {
      title: 'Linear Gradient Stroke Shimmer',
      html: `<div class="text-gradient-wave">AURORA SPECTRA</div>`,
      css: `.text-gradient-wave {
  font-size: 1.5rem;
  font-weight: 800;
  background: linear-gradient(
    to right,
    #8b5cf6 20%,
    #ec4899 40%,
    #06b6d4 60%,
    #8b5cf6 80%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: text-wave 3s infinite linear;
}

@keyframes text-wave {
  to {
    background-position: -200% center;
  }
}`
    },
    'text-glitch': {
      title: 'Cyberpunk Clip Glitch Text',
      html: `<div class="text-glitch" data-text="GLITCH_SYS">GLITCH_SYS</div>`,
      css: `.text-glitch {
  font-size: 1.5rem;
  font-weight: 800;
  position: relative;
  text-transform: uppercase;
  color: #fff;
  letter-spacing: 2px;
}

.text-glitch::before,
.text-glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #080c14; /* Match page background */
}

.text-glitch::before {
  left: 2px;
  text-shadow: -2px 0 #ec4899;
  clip: rect(44px, 450px, 56px, 0);
  animation: glitch-anim 5s infinite linear alternate-reverse;
}

.text-glitch::after {
  left: -2px;
  text-shadow: -2px 0 #06b6d4, 0 2px #8b5cf6;
  clip: rect(85px, 450px, 140px, 0);
  animation: glitch-anim2 5s infinite linear alternate-reverse;
}

@keyframes glitch-anim {
  0% { clip: rect(15px, 9999px, 66px, 0); }
  5% { clip: rect(112px, 9999px, 55px, 0); }
  10% { clip: rect(43px, 9999px, 120px, 0); }
  15% { clip: rect(89px, 9999px, 13px, 0); }
  20% { clip: rect(5px, 9999px, 99px, 0); }
  /* Additional steps can be added for continuous randomness */
  100% { clip: rect(50px, 9999px, 130px, 0); }
}

@keyframes glitch-anim2 {
  0% { clip: rect(82px, 9999px, 5px, 0); }
  5% { clip: rect(32px, 9999px, 115px, 0); }
  10% { clip: rect(145px, 9999px, 22px, 0); }
  /* Additional steps */
  100% { clip: rect(68px, 9999px, 85px, 0); }
}`
    },
    'text-reveal-mask': {
      title: 'Overflow Mask Text Reveal',
      html: `<div class="text-reveal-mask">
  <span>UNFOLDING MOTION</span>
</div>`,
      css: `.text-reveal-mask {
  font-size: 1.3rem;
  font-weight: 700;
  position: relative;
  overflow: hidden;
  padding: 0.2rem 0;
}

.text-reveal-mask span {
  display: block;
  transform: translateY(110%);
  animation: reveal-translate 2.5s cubic-bezier(0.77, 0, 0.175, 1) infinite;
}

@keyframes reveal-translate {
  0% { transform: translateY(110%); }
  25%, 75% { transform: translateY(0%); }
  100% { transform: translateY(-110%); }
}`
    }
  };

  const codeModal = document.getElementById('code-modal');
  const modalTitle = document.getElementById('modal-title-text');
  const modalCodeBlock = document.getElementById('modal-code-block');
  const modalTabButtons = document.querySelectorAll('.modal-tab-btn');
  const modalCodeTitleLabel = document.getElementById('modal-code-title');
  const closeModalTrigger = document.getElementById('modal-close-trigger');

  let activeModalCodeId = '';
  let activeModalTab = 'html'; // default tab inside modal

  function formatModalCodeText() {
    const data = codeRepository[activeModalCodeId];
    if (!data) return;

    if (activeModalTab === 'html') {
      modalCodeTitleLabel.textContent = 'HTML SOURCE';
      modalCodeBlock.textContent = data.html;
    } else {
      modalCodeTitleLabel.textContent = 'CSS SOURCE';
      modalCodeBlock.textContent = data.css;
    }
  }

  // Bind View Code badges click trigger
  document.querySelectorAll('.code-badge').forEach(badge => {
    badge.addEventListener('click', () => {
      const codeId = badge.getAttribute('data-code-id');
      if (codeRepository[codeId]) {
        activeModalCodeId = codeId;
        modalTitle.textContent = codeRepository[codeId].title;
        
        // Reset modal tabs state
        activeModalTab = 'html';
        modalTabButtons.forEach(btn => btn.classList.remove('active'));
        modalTabButtons[0].classList.add('active');

        formatModalCodeText();
        codeModal.classList.add('active');
      }
    });
  });

  // Modal switch tabs (HTML / CSS)
  modalTabButtons.forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      modalTabButtons.forEach(btn => btn.classList.remove('active'));
      tabBtn.classList.add('active');
      activeModalTab = tabBtn.getAttribute('data-modal-tab');
      formatModalCodeText();
    });
  });

  // Close modal click triggers
  closeModalTrigger.addEventListener('click', () => {
    codeModal.classList.remove('active');
  });

  codeModal.addEventListener('click', (e) => {
    if (e.target === codeModal) {
      codeModal.classList.remove('active');
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && codeModal.classList.contains('active')) {
      codeModal.classList.remove('active');
    }
  });


  /* ==========================================================================
     5. CLIPBOARD COPY UTILITIES
     ========================================================================== */
  const toastNotify = document.getElementById('toast-notify');
  let toastTimer;

  function showToast() {
    clearTimeout(toastTimer);
    toastNotify.classList.add('active');
    toastTimer = setTimeout(() => {
      toastNotify.classList.remove('active');
    }, 2500);
  }

  // Copy code from Customizer Playground
  document.getElementById('btn-copy-code').addEventListener('click', () => {
    // Strips HTML spans from playground code-output for pure CSS plain text
    const plainTextCode = codeOutput.textContent;
    navigator.clipboard.writeText(plainTextCode)
      .then(() => showToast())
      .catch(err => console.error('Failed to copy text: ', err));
  });

  // Copy code from modal code block
  document.getElementById('btn-copy-modal-code').addEventListener('click', () => {
    const code = modalCodeBlock.textContent;
    navigator.clipboard.writeText(code)
      .then(() => showToast())
      .catch(err => console.error('Failed to copy text: ', err));
  });

});
