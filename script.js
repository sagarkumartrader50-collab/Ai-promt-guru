/* ================================================
   PROMPTGURU — SCRIPT.JS
   All Interactivity & Functionality
   ================================================ */

// ---- Current Language State ----
let currentLang = 'en';

// ================================================
// 1. LANGUAGE TOGGLE (Hindi / English)
// ================================================
const langToggle = document.getElementById('langToggle');

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  langToggle.textContent = currentLang === 'en' ? '🌐 हिंदी' : '🌐 English';
  updateLanguage();
});

function updateLanguage() {
  const elements = document.querySelectorAll('[data-en][data-hi]');
  elements.forEach(el => {
    const text = el.getAttribute(`data-${currentLang}`);
    if (text) el.textContent = text;
  });

  // Update placeholders
  const searchInput = document.getElementById('promptSearch');
  if (searchInput) {
    searchInput.placeholder = currentLang === 'hi'
      ? 'Prompts खोजें...'
      : 'Search prompts...';
  }
}

// ================================================
// 2. NAVBAR SCROLL EFFECT
// ================================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ================================================
// 3. HAMBURGER MENU
// ================================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const icon = hamburger.querySelector('i');
  icon.className = navLinks.classList.contains('open')
    ? 'fas fa-times'
    : 'fas fa-bars';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelector('i').className = 'fas fa-bars';
  });
});

// ================================================
// 4. ANIMATED COUNTER (Hero Stats)
// ================================================
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target.toLocaleString('en-IN');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString('en-IN');
    }
  }, 16);
}

// Trigger counters when hero section is visible
const counters = document.querySelectorAll('.stat-num');
let countersStarted = false;

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        animateCounter(counter, target);
      });
    }
  });
}, { threshold: 0.5 });

const heroSection = document.getElementById('home');
if (heroSection) counterObserver.observe(heroSection);

// ================================================
// 5. COPY PROMPT FUNCTION
// ================================================
function copyPrompt(promptId, btn) {
  const promptText = document.getElementById(promptId).textContent;
  navigator.clipboard.writeText(promptText).then(() => {
    // Update button
    btn.classList.add('copied');
    const span = btn.querySelector('span');
    const originalText = span.textContent;
    span.textContent = currentLang === 'hi' ? '✅ Copied!' : '✅ Copied!';

    // Show toast
    showToast(currentLang === 'hi' ? '✅ Prompt copy हो गया!' : '✅ Prompt copied to clipboard!');

    // Reset button after 2s
    setTimeout(() => {
      btn.classList.remove('copied');
      span.textContent = originalText;
    }, 2000);
  }).catch(() => {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = promptText;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast('✅ Copied!');
  });
}

// ================================================
// 6. COPY MINI (Hero Floating Cards)
// ================================================
function copyMini(btn, text) {
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✅ Done!';
    showToast('✅ Copied!');
    setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
  });
}

// ================================================
// 7. TOAST NOTIFICATION
// ================================================
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ================================================
// 8. PROMPT FILTER TABS
// ================================================
const tabs = document.querySelectorAll('.tab');
const promptCards = document.querySelectorAll('.prompt-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Update active tab
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.getAttribute('data-filter');

    promptCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'block';
        card.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ================================================
// 9. SEARCH BAR FILTER
// ================================================
const searchInput = document.getElementById('promptSearch');

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();

  // Reset tabs to 'All'
  tabs.forEach(t => t.classList.remove('active'));
  document.querySelector('[data-filter="all"]').classList.add('active');

  promptCards.forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    const text = card.querySelector('.prompt-text').textContent.toLowerCase();
    if (title.includes(query) || text.includes(query)) {
      card.style.display = 'block';
    } else {
      card.style.display = query ? 'none' : 'block';
    }
  });
});

// ================================================
// 10. NEWSLETTER SUBSCRIBE
// ================================================
function subscribe() {
  const email = document.getElementById('emailInput').value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    showToast(currentLang === 'hi' ? '⚠️ Email डालें!' : '⚠️ Please enter your email!');
    return;
  }

  if (!emailRegex.test(email)) {
    showToast(currentLang === 'hi' ? '⚠️ Valid email डालें!' : '⚠️ Please enter a valid email!');
    return;
  }

  document.getElementById('emailInput').value = '';
  showToast(currentLang === 'hi'
    ? '🎉 Subscribe हो गए! Thank you!'
    : '🎉 Subscribed successfully! Thank you!');
}

// Allow Enter key on email input
document.getElementById('emailInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') subscribe();
});

// ================================================
// 11. SMOOTH SCROLL FOR ANCHOR LINKS
// ================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ================================================
// 12. SCROLL ANIMATIONS (Fade-in on Scroll)
// ================================================
const fadeElements = document.querySelectorAll(
  '.prompt-card, .tutorial-card, .step, .section-header, .tool-pill'
);

fadeElements.forEach(el => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 60);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

fadeElements.forEach(el => fadeObserver.observe(el));

// ================================================
// 13. LOAD MORE BUTTON (Simulated)
// ================================================
const loadMoreBtn = document.querySelector('.load-more');
let loadCount = 0;

const morePrompts = [
  {
    category: 'writing',
    tag: 'Writing',
    tagClass: 'writing',
    ai: 'ChatGPT / Claude',
    title: 'YouTube Script Writer',
    titleHi: 'YouTube Script लिखें',
    text: 'Write an engaging 10-minute YouTube script about [topic]. Include hook, main content, examples, and call-to-action. Style: [educational/entertaining/motivational].',
    uses: '3.4k'
  },
  {
    category: 'business',
    tag: 'Business',
    tagClass: 'business',
    ai: 'Claude / ChatGPT',
    title: 'Product Description Writer',
    titleHi: 'Product Description लिखें',
    text: 'Write a compelling product description for [product name]. Include: key features, benefits, target audience, and persuasive buying triggers. Length: 150 words.',
    uses: '2.1k'
  },
  {
    category: 'coding',
    tag: 'Coding',
    tagClass: 'coding',
    ai: 'Claude / ChatGPT',
    title: 'Bug Finder & Fixer',
    titleHi: 'Bug ढूंढें और Fix करें',
    text: 'Review this code for bugs, errors, and performance issues: [paste code]. List all problems found, explain why they are issues, and provide fixed code with comments.',
    uses: '4.8k'
  }
];

if (loadMoreBtn) {
  loadMoreBtn.addEventListener('click', () => {
    if (loadCount >= morePrompts.length) {
      showToast(currentLang === 'hi' ? 'सभी prompts load हो गए!' : 'All prompts loaded!');
      return;
    }

    const p = morePrompts[loadCount];
    const id = `pExtra${loadCount}`;
    const card = document.createElement('div');
    card.className = 'prompt-card fade-in';
    card.setAttribute('data-category', p.category);
    card.innerHTML = `
      <div class="prompt-header">
        <span class="prompt-tag ${p.tagClass}">${p.tag}</span>
        <span class="prompt-ai">${p.ai}</span>
      </div>
      <h3 data-en="${p.title}" data-hi="${p.titleHi}">${currentLang === 'hi' ? p.titleHi : p.title}</h3>
      <p class="prompt-text" id="${id}">${p.text}</p>
      <div class="prompt-footer">
        <button class="copy-btn" onclick="copyPrompt('${id}', this)">
          <i class="fas fa-copy"></i>
          <span data-en="Copy Prompt" data-hi="Copy करें">${currentLang === 'hi' ? 'Copy करें' : 'Copy Prompt'}</span>
        </button>
        <span class="prompt-uses">${p.uses} uses</span>
      </div>
    `;

    document.getElementById('promptsGrid').appendChild(card);

    // Trigger fade-in
    requestAnimationFrame(() => {
      setTimeout(() => card.classList.add('visible'), 50);
    });

    fadeObserver.observe(card);
    loadCount++;

    if (loadCount >= morePrompts.length) {
      loadMoreBtn.textContent = currentLang === 'hi' ? '✅ सब load हो गया' : '✅ All Loaded';
      loadMoreBtn.disabled = true;
      loadMoreBtn.style.opacity = '0.5';
    }
  });
}

// ================================================
// 14. ACTIVE NAV LINK ON SCROLL
// ================================================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navAnchors.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === `#${current}`) {
      a.style.color = 'var(--c-purple)';
    }
  });
});

// ================================================
// 15. PAGE LOAD ANIMATION
// ================================================
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

console.log('%c⚡ PromptGuru Loaded!', 'color: #8b5cf6; font-size: 20px; font-weight: bold;');
console.log('%cMade with ❤️ for India', 'color: #ff2d78; font-size: 14px;');
