/**
 * PORTFOLIO SCRIPT
 * For: Bandaru Hemanth
 */

// =========================================
// SEQUENTIAL LOADER & WELCOME DOORS
// =========================================
window.addEventListener('load', () => {
  const doors = document.getElementById('loaderDoors');
  const s1 = document.getElementById('loaderStage1');
  const s2 = document.getElementById('loaderStage2');
  const lText = document.getElementById('loaderText');
  const lLine = document.querySelector('.loader-line');

  document.body.style.overflow = 'hidden';

  if (doors && s1 && s2 && lText && lLine) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 12) + 6;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        lText.innerText = '100%';
        lLine.style.width = '100%';
        
        // Stage 1 completed -> Stage 2: Welcome
        setTimeout(() => {
          s1.classList.add('hide');
          s2.classList.add('show');
          
          // Stage 2 completed -> Open Portfolio Doors
          setTimeout(() => {
            s2.classList.remove('show');
            s2.style.opacity = '0';
            doors.classList.add('open');
            document.body.style.overflow = 'auto'; // restore scrolling
            document.body.classList.add('start-anim'); // start wrapper anim if needed
            
            setTimeout(() => { doors.style.display = 'none'; }, 1200);
          }, 1500);
          
        }, 400);
      } else {
        lText.innerText = progress + '%';
        lLine.style.width = progress + '%';
      }
    }, 70);
  }
});

// =========================================
// CUSTOM CURSOR
// =========================================
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');
const canvas = document.getElementById('trailCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

let trailPoints = [];

// Handle canvas resizing
function resizeCanvas() {
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

if (cursorDot && cursorOutline) {
  window.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    
    // Dot follows exactly
    cursorDot.style.left = `${x}px`;
    cursorDot.style.top = `${y}px`;
    
    // Push coordinate for the drawing trail effect
    trailPoints.push({ x, y, age: 0 });
    
    // Outline trails smoothly
    cursorOutline.animate({
      left: `${x}px`,
      top: `${y}px`
    }, { duration: 500, fill: "forwards" });
  });

  // Hover effect over interactive elements
  document.querySelectorAll('a, button, input, .wcard, .bc, .hcard, .tcard, .sk').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorOutline.classList.add('hover-active');
    });
    el.addEventListener('mouseleave', () => {
      cursorOutline.classList.remove('hover-active');
    });
  });
}

// Animate the dragging/drawing line trail on canvas
function animateTrail() {
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (trailPoints.length > 0) {
      ctx.beginPath();
      for (let i = 0; i < trailPoints.length; i++) {
        const p = trailPoints[i];
        if (i === 0) {
          ctx.moveTo(p.x, p.y);
        } else {
          ctx.lineTo(p.x, p.y);
        }
        p.age++;
      }
      // Glowing drawing line effect
      ctx.strokeStyle = `rgba(0, 240, 255, 0.5)`;
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Remove points that get too old (so the line fades away quickly)
      trailPoints = trailPoints.filter(p => p.age < 20);
    }
  }
  requestAnimationFrame(animateTrail);
}
animateTrail();

// =========================================
// PIXEL SCROLL COUNTER (Footer)
// =========================================
const pxEl = document.getElementById('px');
if (pxEl) {
  window.addEventListener('scroll', () => {
    pxEl.innerText = Math.round(window.scrollY).toLocaleString();
  }, { passive: true });
}

// =========================================
// NAVBAR EFFECT
// =========================================
const mainNav = document.getElementById('mainNav');
if (mainNav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      mainNav.style.background = 'rgba(3, 3, 5, 0.85)';
      mainNav.style.backdropFilter = 'blur(16px)';
      mainNav.style.padding = '15px 40px';
      mainNav.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
    } else {
      mainNav.style.background = 'transparent';
      mainNav.style.backdropFilter = 'none';
      mainNav.style.padding = '30px 40px';
      mainNav.style.borderBottom = 'none';
    }
    // Mobile reset
    if (window.innerWidth <= 768) {
      mainNav.style.padding = '15px 20px';
    }
  }, { passive: true });
}

// =========================================
// HERO PARALLAX (Mouse Move)
// =========================================
const heroCards = document.querySelectorAll('.hcard');
const hero = document.getElementById('hero');

if (hero && heroCards.length > 0) {
  hero.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    heroCards.forEach((card, ix) => {
      const depth = (ix + 1) * 15;
      card.style.transform = `translate(${dx * depth}px, ${dy * depth}px) rotate(${card.dataset.rot || 0}deg)`;
    });
  });

  // Save the original rotation data
  heroCards.forEach(card => {
    const transform = window.getComputedStyle(card).transform;
    if(transform !== 'none') {
      let values = transform.split('(')[1];
      values = values.split(')')[0];
      values = values.split(',');
      const a = values[0];
      const b = values[1];
      const angle = Math.round(Math.atan2(b, a) * (180/Math.PI));
      card.dataset.rot = angle;
    } else {
      card.dataset.rot = 0;
    }
  });

  hero.addEventListener('mouseleave', () => {
    heroCards.forEach(card => {
      card.style.transform = `translate(0, 0) rotate(${card.dataset.rot}deg)`;
    });
  });
}

// =========================================
// ATOM AI CHAT PANEL
// =========================================
const atomBtn = document.getElementById('atomBtn');
const atomPanel = document.getElementById('atomPanel');
const atomClose = document.getElementById('atomClose');
const atomTip = document.getElementById('atomTip');

const atomQ = document.getElementById('atomQ');
const atomSend = document.getElementById('atomSend');
const atomAns = document.getElementById('atomAns');

const AD = {
  projects: 'Hemanth has built 3 key projects: a Sales Data Dashboard (Excel), a GDP Analysis (Python), and a Pet Adoption Website (JS).',
  skills: 'Core skills include Python, C/C++, Java, SQL, Power BI, Excel, HTML, CSS, JavaScript.',
  contact: 'Email: bandaruhemanth920@gmail.com | LinkedIn: bandaru-hemanth | GitHub: Hemanth0555.',
  education: 'B.Tech CSE at Lovely Professional University. He also scored 100% in Matriculation!'
};

if (atomBtn) {
  atomBtn.addEventListener('click', () => {
    atomPanel.classList.toggle('show');
    if (atomTip) atomTip.classList.add('hide');
  });
  atomClose.addEventListener('click', () => {
    atomPanel.classList.remove('show');
  });

  // Hide tip after a few seconds automatically
  setTimeout(() => { if(atomTip) atomTip.classList.add('hide'); }, 6000);
}

window.askAtom = function(topic) {
  atomQ.value = "Tell me about your " + topic + ".";
  handleAtom();
};

function handleAtom() {
  const q = atomQ.value.trim().toLowerCase();
  if(!q) return;

  let r = "I'm not sure! Try asking about projects, skills, education, or contact info.";
  if (q.includes('project') || q.includes('work')) r = AD.projects;
  else if (q.includes('skill') || q.includes('tech') || q.includes('know')) r = AD.skills;
  else if (q.includes('contact') || q.includes('email') || q.includes('reach')) r = AD.contact;
  else if (q.includes('edu') || q.includes('college') || q.includes('study')) r = AD.education;
  else if (q.includes('hi') || q.includes('hello')) r = "Hi there! I'm Atom, Hemanth's assistant. What would you like to know?";

  atomAns.innerHTML = `
    <div style="margin-bottom:10px; opacity:0.6; font-size:0.8rem;">You: ${atomQ.value}</div>
    <div style="background:rgba(0,240,255,0.1); padding:10px 15px; border-radius:8px; border:1px solid rgba(0,240,255,0.2); color:#fff;">
      ${r}
    </div>
  `;
  atomQ.value = '';
}

if (atomSend) {
  atomSend.addEventListener('click', handleAtom);
  atomQ.addEventListener('keydown', e => { if(e.key === 'Enter') handleAtom(); });
}

// =========================================
// BENTO CONTACT FORM
// =========================================
window.sendMsg = function() {
  const nm = document.getElementById('bName').value.trim();
  const mg = document.getElementById('bMsg').value.trim();
  const st = document.getElementById('bcSent');

  if (!nm || !mg) {
    st.textContent = "Please fill out both fields!";
    st.style.color = "#f87171";
    return;
  }
  
  st.textContent = "Sending message...";
  st.style.color = "#fbbf24";

  fetch("https://formsubmit.co/ajax/bandaruhemanth920@gmail.com", {
    method: "POST",
    headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
    body: JSON.stringify({
        name: nm,
        message: mg,
        _subject: "New Portfolio Message from " + nm
    })
  })
  .then(response => response.json())
  .then(data => {
      st.textContent = "✓ Message sent successfully, " + nm + "!";
      st.style.color = "#10b981";
      document.getElementById('bName').value = '';
      document.getElementById('bMsg').value = '';
      setTimeout(() => { st.textContent = ''; }, 4000);
  })
  .catch(error => {
      st.textContent = "Error sending message. Please try again.";
      st.style.color = "#f87171";
      console.log(error);
  });
};

// =========================================
// MUSIC PLAYER
// =========================================
let mPlay = false;
let mProg = 0;
// Using a royalty-free music link for background music
const bgMusic = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.5;

bgMusic.addEventListener('timeupdate', () => {
  const pb = document.getElementById('mProg');
  if (bgMusic.duration) {
    mProg = (bgMusic.currentTime / bgMusic.duration) * 100;
    if (pb) pb.style.width = mProg + "%";
  }
});

window.toggleMusic = function() {
  mPlay = !mPlay;
  const ic = document.getElementById('mIcon');

  if (mPlay) {
    ic.className = 'fas fa-pause';
    bgMusic.play().catch(e => console.log("Audio play failed:", e));
  } else {
    ic.className = 'fas fa-play';
    bgMusic.pause();
  }
};

// =========================================
// LENIS SMOOTH SCROLL (Premium Inertia)
// =========================================
const lenis = new Lenis({
  autoRaf: true,
  duration: 1.5,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  wheelMultiplier: 1.2
});

// =========================================
// BIDIRECTIONAL REVEAL ANIMATIONS
// =========================================
const reveals = document.querySelectorAll('.bc, .wcard, .tcard, .ae-item, .edu-item, .sk, .sec-hdr, .works-hdr, .stats-ticker');

const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.style.opacity = '1';
      en.target.style.transform = 'translateY(0) scale(1)';
    } else {
      const top = en.boundingClientRect.top;
      // If leaving from the top of the screen (scrolling down), hide it upwards.
      // If leaving from the bottom (scrolling up), hide it downwards.
      if (top < 0) {
         en.target.style.transform = 'translateY(-30px) scale(0.95)';
      } else {
         en.target.style.transform = 'translateY(30px) scale(0.95)';
      }
      en.target.style.opacity = '0';
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px) scale(0.95)';
  el.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  obs.observe(el);
});

// =========================================
// ACTIVE NAV LINK HIGHLIGHT
// =========================================
const sectionsContent = document.querySelectorAll("section[id], footer[id]");
const navLinksAnchors = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sectionsContent.forEach((section) => {
    const sectionTop = section.offsetTop;
    // 200px offset helps trigger active link when section approaches
    if (pageYOffset >= (sectionTop - 200)) {
      current = section.getAttribute("id");
    }
  });

  navLinksAnchors.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current) && current !== "") {
      link.classList.add("active");
    }
  });
});

// =========================================
// AUTO YEAR – FOOTER
// =========================================
const footerYear = document.getElementById('footerYear');
if (footerYear) footerYear.textContent = new Date().getFullYear();

// =========================================
// UNIVERSAL 3D CARD TILT EFFECT (Professional)
// =========================================
const tiltCards = document.querySelectorAll('.bc, .wcard, .sk, .tcard, .ae-item, .edu-item, .hero-center, .hero-left, .hero-right');

tiltCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    if (window.innerWidth <= 768) return; // Disable on mobile
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Very subtle tilt looks more professional (max 8 degrees)
    const rotateX = ((y - centerY) / centerY) * -8; 
    const rotateY = ((x - centerX) / centerX) * 8;
    
    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.transition = 'none';
    card.style.zIndex = 10;
    
    // Pop inner elements
    const inner = card.querySelectorAll('.bc-name, .bc-label, .wtitle, .tc-t, .music-art, i, img, .sk-l, .hero-name, .hero-avatar, .hero-greet');
    inner.forEach(el => {
      el.style.transform = 'translateZ(40px)';
    });
  });

  card.addEventListener('mouseleave', () => {
    if (window.innerWidth <= 768) return;
    card.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)';
    card.style.zIndex = 1;

    const inner = card.querySelectorAll('.bc-name, .bc-label, .wtitle, .tc-t, .music-art, i, img, .sk-l, .hero-name, .hero-avatar, .hero-greet');
    inner.forEach(el => {
      el.style.transform = 'translateZ(0px)';
    });
  });
});