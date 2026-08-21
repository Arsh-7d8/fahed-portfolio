/**
 * ============================================================================
 * FAHED SHAFI — INTERACTIVE VIDEO ENGINE & 3D EDITORIAL GALLERY
 * ============================================================================
 * 
 * Features:
 *   1. Zero-glitch hover video previews (Three.js WebGL cards & Hero Stage)
 *   2. Cinematic Fullscreen / Lightbox Player with seamless controls
 *   3. Custom mix-blend-mode cursor with silky 60fps lerping & micro-interactions
 *   4. Accurate live ticking editorial clock (top center)
 *   5. Complete keyboard navigation suite (Esc, Space, Arrows, F, M)
 *   6. Unveil.fr-calibrated 3D diagonal track with inertia wheel & throw physics
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DOM ELEMENTS
  // --------------------------------------------------------------------------
  const liveClock = document.getElementById('liveClock');

  // Modals / Overlays
  const workModal = document.getElementById('workModal');
  const aboutModal = document.getElementById('aboutModal');
  const contactModal = document.getElementById('contactModal');

  // Navigation Buttons
  const openWorkBtn = document.getElementById('openWorkBtn');
  const heroOpenWorkBtn = document.getElementById('heroOpenWorkBtn');
  const closeWorkBtn = document.getElementById('closeWorkBtn');

  const openAboutBtn = document.getElementById('openAboutBtn');
  const closeAboutBtn = document.getElementById('closeAboutBtn');

  const openContactBtn = document.getElementById('openContactBtn');
  const closeContactBtn = document.getElementById('closeContactBtn');

  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const navBracketBtns = document.querySelectorAll('.nav-bracket-btn');

  // Home Hero Frame
  const framedMedia = document.getElementById('framedMedia');
  const heroImage = document.getElementById('heroImage');

  // 3D Work Gallery Controls, Audio & Footer Info
  const workAudioBtn = document.getElementById('workAudioBtn');
  const workFooterTitle = document.getElementById('workFooterTitle');
  const workFooterSpecs = document.getElementById('workFooterSpecs');
  
  // Audio Policy: Always ON for PC, Mac, iPad, Tablets. Only use toggle button on mobile smartphones.
  const isMobilePhone = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) && (window.innerWidth <= 640 || window.screen.width <= 640);
  let isAudioActive = !isMobilePhone;

  // 3D Work Gallery Controls & Badges
  const counterCurrent = document.getElementById('counterCurrent');
  const counterTotal = document.getElementById('counterTotal');
  const deckAspectBadge = document.getElementById('deckAspectBadge');
  const deckPrevBtn = document.getElementById('deckPrevBtn');
  const deckNextBtn = document.getElementById('deckNextBtn');
  const threeViewport = document.getElementById('threeViewport');
  const canvas = document.getElementById('unveilCanvas');

  // --------------------------------------------------------------------------
  // 2. PROJECT DATA MODEL (12 Curated Edits — Precision Calibrated Dimensions)
  // --------------------------------------------------------------------------
  const projectsData = [
    {
      id: 1,
      title: "Before / After Devanshi",
      kicker: "COLOR & RETOUCH",
      specs: "9:16 Vertical • 60 FPS",
      video: "edits/devanshi-before-after.mp4",
      thumbnail: "assets/thumbnails/devanshi-before-after.jpg",
      aspectType: "vertical", // 9:16
      w: 1.39,
      h: 2.47
    },
    {
      id: 2,
      title: "Before / After Neurocare",
      kicker: "COMMERCIAL CAMPAIGN",
      specs: "9:16 Vertical • Medical Cut",
      video: "edits/neurocare-commercial.mp4",
      thumbnail: "assets/thumbnails/neurocare-commercial.jpg",
      aspectType: "vertical", // 9:16
      w: 1.39,
      h: 2.47
    },
    {
      id: 3,
      title: "Consistency Over Talent",
      kicker: "KINETIC REEL",
      specs: "9:16 Vertical • Speed Ramps",
      video: "edits/consistency-reel.mp4",
      thumbnail: "assets/thumbnails/consistency-reel.jpg",
      aspectType: "vertical", // 9:16
      w: 1.39,
      h: 2.47
    },
    {
      id: 4,
      title: "Davie Motion Edit",
      kicker: "BRAND CAMPAIGN",
      specs: "3:4 Vertical • Assembly",
      video: "edits/davie-motion.mp4",
      thumbnail: "assets/thumbnails/davie-motion.jpg",
      aspectType: "vertical", // 3:4
      w: 1.57,
      h: 2.09
    },
    {
      id: 5,
      title: "Unbreakable Mindset",
      kicker: "STORYTELLING REEL",
      specs: "9:16 Vertical • LUT Grade",
      video: "edits/unbreakable-mindset.mp4",
      thumbnail: "assets/thumbnails/unbreakable-mindset.jpg",
      aspectType: "vertical", // 9:16
      w: 1.39,
      h: 2.47
    },
    {
      id: 6,
      title: "Jittu Motion Narrative",
      kicker: "COMMERCIAL CUT",
      specs: "9:16 Vertical • Visual FX",
      video: "edits/jittu-narrative.mp4",
      thumbnail: "assets/thumbnails/jittu-narrative.jpg",
      aspectType: "vertical", // 9:16
      w: 1.39,
      h: 2.47
    },
    {
      id: 7,
      title: "Pre-Comp Motion Cut",
      kicker: "EXPERIMENTAL",
      specs: "9:16 Vertical • Motion Design",
      video: "edits/precomp-motion.mp4",
      thumbnail: "assets/thumbnails/precomp-motion.jpg",
      aspectType: "vertical", // 9:16
      w: 1.39,
      h: 2.47
    },
    {
      id: 8,
      title: "Real Estate Cinematic",
      kicker: "LUXURY ARCHITECTURE",
      specs: "9:16 Vertical • Speed Ramp",
      video: "edits/real-estate-luxury.mp4",
      thumbnail: "assets/thumbnails/real-estate-luxury.jpg",
      aspectType: "vertical", // 9:16
      w: 1.39,
      h: 2.47
    },
    {
      id: 9,
      title: "Shopify E-Commerce",
      kicker: "PRODUCT SHOWCASE",
      specs: "16:9 Widescreen • 4K DCI",
      video: "edits/shopify-ecommerce.mp4",
      thumbnail: "assets/thumbnails/shopify-ecommerce.jpg",
      aspectType: "landscape", // 16:9
      w: 2.55,
      h: 1.43
    },
    {
      id: 10,
      title: "SkillKube Tech Cut",
      kicker: "TECH COMMERCIAL",
      specs: "1:1 Square • UI Motion",
      video: "edits/skillkube-tech.mp4",
      thumbnail: "assets/thumbnails/skillkube-tech.jpg",
      aspectType: "square", // 1:1
      w: 1.78,
      h: 1.78
    },
    {
      id: 11,
      title: "Trial 30-Sec Impact",
      kicker: "TRAILER MONTAGE",
      specs: "16:9 Widescreen • 4K UHD",
      video: "edits/trial-impact-trailer.mp4",
      thumbnail: "assets/thumbnails/trial-impact-trailer.jpg",
      aspectType: "landscape", // 16:9
      w: 2.55,
      h: 1.43
    },
    {
      id: 12,
      title: "Dr. Chirag Healthcare",
      kicker: "DOCUMENTARY",
      specs: "9:16 Vertical • DaVinci Cut",
      video: "edits/dr-chirag-medical.mp4",
      thumbnail: "assets/thumbnails/dr-chirag-medical.jpg",
      aspectType: "vertical", // 9:16
      w: 1.39,
      h: 2.47
    }
  ];

  const totalCards = projectsData.length;
  if (counterTotal) counterTotal.textContent = String(totalCards).padStart(3, '0');

  // --------------------------------------------------------------------------
  // 3. ACCURATE LIVE TICKING CLOCK
  // --------------------------------------------------------------------------
  function updateLiveClock() {
    if (!liveClock) return;
    const now = new Date();
    const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
    
    const day = days[now.getDay()];
    const month = months[now.getMonth()];
    const date = String(now.getDate()).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    liveClock.textContent = `${day} ${month} ${date} ${year}, ${hours}:${minutes}:${seconds}`;
  }
  updateLiveClock();
  setInterval(updateLiveClock, 500);

  // --------------------------------------------------------------------------
  // 4. MIX-BLEND-MODE CUSTOM CURSOR ENGINE
  // --------------------------------------------------------------------------
  let cursorEl = document.getElementById('customCursor');
  let cursorLabelEl = document.getElementById('cursorLabel');

  if (!cursorEl) {
    cursorEl = document.createElement('div');
    cursorEl.className = 'custom-cursor';
    cursorEl.id = 'customCursor';
    cursorEl.innerHTML = `
      <div class="cursor-dot"></div>
      <div class="cursor-ring"></div>
      <span class="cursor-label" id="cursorLabel"></span>
    `;
    document.body.appendChild(cursorEl);
    cursorLabelEl = cursorEl.querySelector('#cursorLabel');
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;
  let isCursorVisible = false;
  let currentCursorMode = 'default';

  function setCursorMode(mode, label = '') {
    if (currentCursorMode === mode && cursorLabelEl && cursorLabelEl.textContent === label) return;
    currentCursorMode = mode;
    
    cursorEl.classList.remove('is-hover', 'is-view', 'is-drag', 'is-active');

    if (mode === 'hover') {
      cursorEl.classList.add('is-hover');
    } else if (mode === 'view') {
      cursorEl.classList.add('is-view');
      if (cursorLabelEl) cursorLabelEl.textContent = label || 'VIEW';
    } else if (mode === 'drag') {
      cursorEl.classList.add('is-drag');
      if (cursorLabelEl) cursorLabelEl.textContent = label || 'DRAG';
    } else if (mode === 'active') {
      cursorEl.classList.add('is-active');
    }
  }

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isCursorVisible) {
      isCursorVisible = true;
      cursorEl.classList.add('is-visible');
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    isCursorVisible = false;
    cursorEl.classList.remove('is-visible');
  });

  document.addEventListener('mouseenter', () => {
    isCursorVisible = true;
    cursorEl.classList.add('is-visible');
  });

  window.addEventListener('mousedown', () => {
    cursorEl.classList.add('is-active');
  });

  window.addEventListener('mouseup', () => {
    cursorEl.classList.remove('is-active');
  });

  // Attach interactive hover triggers
  function attachCursorHoverListeners() {
    const interactiveSelectors = 'a, button, input, textarea, [role="button"], .nav-bracket-btn, .filter-tag-btn, .unveil-nav-btn, .hero-work-btn, .expanded-email-cta, .contact-row, .overlay-close-btn, .work-close-btn, .expanded-close-btn';
    
    document.querySelectorAll(interactiveSelectors).forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (!isDragging) setCursorMode('hover');
      });
      el.addEventListener('mouseleave', () => {
        if (!isDragging) setCursorMode('default');
      });
    });
  }
  attachCursorHoverListeners();

  // --------------------------------------------------------------------------
  // 5. HERO STAGE STATIC MASTER IMAGE
  // --------------------------------------------------------------------------
  if (framedMedia) {
    framedMedia.addEventListener('mouseenter', () => {
      setCursorMode('view', 'EXPLORE');
    });

    framedMedia.addEventListener('mouseleave', () => {
      setCursorMode('default');
    });

    framedMedia.addEventListener('click', () => {
      openWorkGallery();
    });
  }

  // --------------------------------------------------------------------------
  // 6. THREE.JS 3D DIAGONAL WORK GALLERY ENGINE (STUDIO LIGHTING, SOFT SHADOWS & FLUID DYNAMICS)
  // --------------------------------------------------------------------------
  let scene, camera, renderer;
  let cardObjects = [];
  let textureLoader;
  let raycaster, mouseVec;
  let hoveredCard = null;
  let isSceneInit = false;
  let contactShadowTexture = null;

  // Track progress & physics
  let currentProgress = 0;
  let targetProgress = 0;
  let focusedCardIndex = 0;

  // Generate Ultra-Soft Gaussian Radial Contact Shadow Texture
  function getSoftContactShadowTexture() {
    if (contactShadowTexture) return contactShadowTexture;
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    const grad = ctx.createRadialGradient(256, 256, 50, 256, 256, 245);
    grad.addColorStop(0.0, 'rgba(0, 0, 0, 0.45)');
    grad.addColorStop(0.3, 'rgba(0, 0, 0, 0.25)');
    grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.08)');
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(28, 28, 456, 456, 52);
    ctx.fill();

    contactShadowTexture = new THREE.CanvasTexture(c);
    contactShadowTexture.minFilter = THREE.LinearFilter;
    contactShadowTexture.magFilter = THREE.LinearFilter;
    return contactShadowTexture;
  }

  function initThreeScene() {
    if (isSceneInit) return;
    isSceneInit = true;

    scene = new THREE.Scene();

    const w = threeViewport.clientWidth || window.innerWidth;
    const h = threeViewport.clientHeight || window.innerHeight;

    camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // Studio Lighting Configuration
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.96);
    scene.add(ambientLight);

    const studioKeyLight = new THREE.DirectionalLight(0xffffff, 0.4);
    studioKeyLight.position.set(4, 7, 8);
    scene.add(studioKeyLight);

    textureLoader = new THREE.TextureLoader();
    raycaster = new THREE.Raycaster();
    mouseVec = new THREE.Vector2(-999, -999);

    const shadowTex = getSoftContactShadowTexture();

    projectsData.forEach((data, index) => {
      // Precision Native Video Dimensions (Full-Bleed Frame Fit)
      const cardW = data.w || 1.39;
      const cardH = data.h || 2.47;
      const geom = new THREE.PlaneGeometry(cardW, cardH, 1, 1);
      const hitGeom = new THREE.PlaneGeometry(cardW * 1.25, cardH * 1.2, 1, 1);
      const hitMat = new THREE.MeshBasicMaterial({ opacity: 0, transparent: true, depthWrite: false });

      // 1. Soft Realistic Gaussian Contact Shadow Plane
      const shadowGeom = new THREE.PlaneGeometry(cardW * 1.22, cardH * 1.22, 1, 1);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const shadowMesh = new THREE.Mesh(shadowGeom, shadowMat);
      shadowMesh.position.set(0.06, -0.08, -0.04);

      // 2. High-Resolution Poster Texture (Full-Bleed Frame Fit with Cache-Busting Versioning)
      const posterTexture = textureLoader.load(
        encodeURI(data.thumbnail) + '?v=2026',
        () => {
          mat.needsUpdate = true;
        }
      );
      posterTexture.minFilter = THREE.LinearMipmapLinearFilter;
      posterTexture.magFilter = THREE.LinearFilter;
      posterTexture.generateMipmaps = true;
      if (THREE.SRGBColorSpace) {
        posterTexture.colorSpace = THREE.SRGBColorSpace;
      }

      const mat = new THREE.MeshBasicMaterial({
        map: posterTexture,
        transparent: true,
        opacity: 1.0,
        side: THREE.DoubleSide
      });

      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(0, 0, 0);
      mesh.userData = { index, data };

      // 3. Crisp 1px Dark Perimeter Hairline Border (Exact Outer Perimeter, Zero Internal Seams)
      const hw = cardW / 2;
      const hh = cardH / 2;
      const borderPoints = [
        new THREE.Vector3(-hw, -hh, 0.003),
        new THREE.Vector3(hw, -hh, 0.003),
        new THREE.Vector3(hw, hh, 0.003),
        new THREE.Vector3(-hw, hh, 0.003),
        new THREE.Vector3(-hw, -hh, 0.003)
      ];
      const borderGeom = new THREE.BufferGeometry().setFromPoints(borderPoints);
      const borderLineMat = new THREE.LineBasicMaterial({
        color: 0x141418,
        transparent: true,
        opacity: 0.65
      });
      const borderLine = new THREE.Line(borderGeom, borderLineMat);
      borderLine.position.set(0, 0, 0.001);

      const subGroup = new THREE.Group();
      subGroup.add(shadowMesh);
      subGroup.add(mesh);
      subGroup.add(borderLine);

      // 4. Stationary Hit Proxy Mesh for rock-solid raycasting
      const hitMesh = new THREE.Mesh(hitGeom, hitMat);
      hitMesh.userData = { index, data };

      const mainGroup = new THREE.Group();
      mainGroup.add(subGroup);
      mainGroup.add(hitMesh);

      scene.add(mainGroup);

      cardObjects.push({
        mainGroup,
        subGroup,
        mesh,
        borderLine,
        borderLineMat,
        hitMesh,
        mat,
        shadowMesh,
        shadowMat,
        posterTexture,
        video: null,
        videoTexture: null,
        cardW,
        cardH,
        index,
        data,
        isHovered: false
      });
    });

    window.addEventListener('resize', onWindowResize);
  }

  function onWindowResize() {
    if (!renderer || !camera || !threeViewport) return;
    const w = threeViewport.clientWidth || window.innerWidth;
    const h = threeViewport.clientHeight || window.innerHeight;
    camera.aspect = w / h;

    // Mobile Adaptive Camera Calibration (Zero clipping on narrow phone screens)
    if (w < 768) {
      camera.fov = 52;
      camera.position.set(0, 0, 8.6);
    } else {
      camera.fov = 40;
      camera.position.set(0, 0, 7.5);
    }

    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  }

  // Card Hover Preview Controllers (Bubbly Lift, Crisp Dark Border & Hover-Only Playback)
  function activateCardHover(card) {
    if (!card) return;
    card.isHovered = true;

    // Bubbly spring scale + physical elevation
    gsap.to(card.subGroup.scale, {
      x: 1.07,
      y: 1.07,
      z: 1.07,
      duration: 0.55,
      ease: "back.out(2.2)",
      overwrite: "auto"
    });

    gsap.to(card.subGroup.position, {
      x: 0.36,
      y: 0.18,
      z: 0.45,
      duration: 0.5,
      ease: "expo.out",
      overwrite: "auto"
    });

    // Dark hairline border illumination
    if (card.borderLineMat) {
      gsap.to(card.borderLineMat, {
        opacity: 0.95,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto"
      });
    }

    // Deep dynamic contact shadow expansion
    if (card.shadowMesh && card.shadowMat) {
      gsap.to(card.shadowMesh.position, {
        x: 0.16,
        y: -0.18,
        z: -0.06,
        duration: 0.5,
        ease: "expo.out",
        overwrite: "auto"
      });
      gsap.to(card.shadowMesh.scale, {
        x: 1.14,
        y: 1.14,
        duration: 0.5,
        ease: "expo.out",
        overwrite: "auto"
      });
      gsap.to(card.shadowMat, {
        opacity: 0.54,
        duration: 0.5,
        ease: "expo.out",
        overwrite: "auto"
      });
    }

    // Play video ONLY on hover
    playCardVideo(card);

    setCursorMode('view', 'VIEW');
  }

  function playCardVideo(card) {
    if (!card) return;

    if (!card.video) {
      const vid = document.createElement('video');
      vid.src = card.data.video + '?v=2026';
      vid.setAttribute('playsinline', '');
      vid.setAttribute('webkit-playsinline', '');
      if (!isAudioActive) {
        vid.setAttribute('muted', '');
      }
      vid.muted = !isAudioActive;
      vid.volume = 1.0;
      vid.loop = true;
      vid.preload = 'auto';

      const vTex = new THREE.VideoTexture(vid);
      vTex.generateMipmaps = false;
      vTex.minFilter = THREE.LinearFilter;
      vTex.magFilter = THREE.LinearFilter;
      vTex.format = THREE.RGBAFormat;
      if (THREE.SRGBColorSpace) {
        vTex.colorSpace = THREE.SRGBColorSpace;
      }

      card.video = vid;
      card.videoTexture = vTex;

      const swapToVideoFrame = () => {
        if (card.isHovered && card.mat && card.video && card.video.readyState >= 2 && card.video.currentTime > 0) {
          card.mat.map = card.videoTexture;
          card.mat.needsUpdate = true;
        }
      };

      vid.addEventListener('playing', swapToVideoFrame);
      vid.addEventListener('timeupdate', swapToVideoFrame);
    }

    if (card.video) {
      card.video.muted = !isAudioActive;
      card.video.volume = 1.0;
      const playPromise = card.video.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          if (card.isHovered && card.mat && card.videoTexture && card.video.readyState >= 2 && card.video.currentTime > 0) {
            card.mat.map = card.videoTexture;
            card.mat.needsUpdate = true;
          }
        }).catch(() => {
          if (card.video) {
            card.video.muted = true;
            card.video.play().then(() => {
              if (card.isHovered && card.mat && card.videoTexture && card.video.readyState >= 2 && card.video.currentTime > 0) {
                card.mat.map = card.videoTexture;
                card.mat.needsUpdate = true;
              }
            }).catch(() => {});
          }
        });
      }
    }
  }

  function deactivateCardHover(card) {
    if (!card) return;
    card.isHovered = false;

    // Smooth return from bubbly state
    gsap.to(card.subGroup.scale, {
      x: 1.0,
      y: 1.0,
      z: 1.0,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto"
    });

    gsap.to(card.subGroup.position, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto"
    });

    // Return contact shadow to resting state
    if (card.shadowMesh && card.shadowMat) {
      gsap.to(card.shadowMesh.position, {
        x: 0.06,
        y: -0.08,
        z: -0.04,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto"
      });
      gsap.to(card.shadowMesh.scale, {
        x: 1.0,
        y: 1.0,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto"
      });
      gsap.to(card.shadowMat, {
        opacity: 0.35,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto"
      });
    }

    // Return dark hairline border to resting state
    if (card.borderLineMat) {
      gsap.to(card.borderLineMat, {
        opacity: 0.65,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto"
      });
    }

    // Stop video and restore crisp poster frame immediately on mouse leave
    if (card.video && !card.video.paused) {
      card.video.pause();
    }
    if (card.posterTexture && card.mat) {
      card.mat.map = card.posterTexture;
      card.mat.needsUpdate = true;
    }

    if (currentCursorMode === 'view') {
      setCursorMode('default');
    }
  }

  // 3D Deck Update Loop (Pure, Butter-Smooth Static-Locked Trajectory with Clean Occlusion)
  function updateThreeDeck() {
    if (!workModal?.classList.contains('active')) return;

    // Smooth lerp progress
    currentProgress += (targetProgress - currentProgress) * 0.095;

    const G = 0.62;
    const F = (totalCards * G) / 2;

    cardObjects.forEach((item) => {
      const fe = item.index - currentProgress;
      const offset = gsap.utils.wrap(-F, F, fe * G);

      // Symmetrical center-aligned diagonal trajectory:
      // Upper-Right (+X, +Y, -Z in distance) to Lower-Left (-X, -Y, +Z in foreground)
      const posX = offset * 1.88;
      const posY = offset * 0.96;
      const posZ = -offset * 3.15;

      item.mainGroup.position.x = posX;
      item.mainGroup.position.y = posY;
      item.mainGroup.position.z = posZ;
      
      // Clean, straight, static-locked angles (Zero wobble, zero flickering)
      item.mainGroup.rotation.y = -Math.PI / 14;
      item.mainGroup.rotation.x = Math.PI / 28;
      item.mainGroup.rotation.z = 0;

      // Horizon Distance Fade & Clean Foreground Occlusion (Zero Translucent Ghost Boxes)
      let alpha = 1.0;
      let isVisible = true;

      if (offset > 0) {
        const distRatio = offset / F;
        if (distRatio > 0.45) {
          alpha = Math.max(0.0, (1.0 - distRatio) / 0.55);
        }
        isVisible = alpha > 0.02;
      } else {
        const exitRatio = Math.abs(offset) / F;
        if (exitRatio > 0.35) {
          isVisible = false;
          alpha = 0.0;
        }
      }

      if (item.mat) item.mat.opacity = alpha;
      if (item.borderLineMat) item.borderLineMat.opacity = alpha * (item.isHovered ? 0.95 : 0.65);
      if (item.shadowMat) item.shadowMat.opacity = alpha * (item.isHovered ? 0.54 : 0.35);

      item.mainGroup.visible = isVisible;
    });

    // Track focused card for counter
    let nearestIndex = 0;
    let nearestDist = Infinity;
    cardObjects.forEach(item => {
      const d = Math.abs(item.mainGroup.position.x) + Math.abs(item.mainGroup.position.y) + Math.abs(item.mainGroup.position.z);
      if (d < nearestDist) {
        nearestDist = d;
        nearestIndex = item.index;
      }
    });

    if (nearestIndex !== focusedCardIndex) {
      focusedCardIndex = nearestIndex;
      if (counterCurrent) counterCurrent.textContent = String(nearestIndex + 1).padStart(3, '0');
      const activeItem = projectsData[nearestIndex];
      if (activeItem) {
        if (deckAspectBadge) deckAspectBadge.textContent = activeItem.specs.split('•')[0].trim();
        const workFooterTitle = document.getElementById('workFooterTitle');
        const workFooterSpecs = document.getElementById('workFooterSpecs');
        if (workFooterTitle) workFooterTitle.textContent = activeItem.title.toUpperCase();
        if (workFooterSpecs) workFooterSpecs.textContent = `${activeItem.specs} • ${activeItem.kicker}`;
      }
    }

    // Raycast hit proxies
    raycaster.setFromCamera(mouseVec, camera);
    const visibleHitMeshes = cardObjects.filter(c => c.mainGroup.visible).map(c => c.hitMesh);
    const intersects = raycaster.intersectObjects(visibleHitMeshes);

    if (intersects.length > 0 && !isDragging) {
      const hit = intersects[0].object;
      const hitItem = cardObjects.find(c => c.hitMesh === hit);

      if (hitItem && hoveredCard !== hitItem) {
        if (hoveredCard) deactivateCardHover(hoveredCard);
        hoveredCard = hitItem;
        activateCardHover(hoveredCard);
      }
    } else {
      if (hoveredCard) {
        deactivateCardHover(hoveredCard);
        hoveredCard = null;
      }
    }

    renderer.render(scene, camera);
  }

  // 60FPS Render & Cursor Loop
  function mainLoop() {
    // 1. Update 3D WebGL Deck
    updateThreeDeck();

    // 2. Smooth Lerp Custom Cursor
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    if (cursorEl) {
      cursorEl.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    }

    requestAnimationFrame(mainLoop);
  }
  mainLoop();

  // Mouse tracking inside 3D viewport
  threeViewport?.addEventListener('mousemove', (e) => {
    const rect = threeViewport.getBoundingClientRect();
    mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  });

  threeViewport?.addEventListener('mouseleave', () => {
    mouseVec.set(-999, -999);
  });

  // --------------------------------------------------------------------------
  // 7. INTERACTIVE 3D DECK SCROLL, DRAG & GLIDE CONTROLS
  // --------------------------------------------------------------------------
  // Wheel Scroll
  window.addEventListener('wheel', (e) => {
    if (!workModal?.classList.contains('active')) return;
    const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    targetProgress += raw * 0.004;
  }, { passive: true });

  // Pointer Drag & Click Disambiguation
  let isPointerDown = false;
  let isDragging = false;
  let dragStartX = 0, dragStartY = 0;
  let dragStartProgress = 0;
  let lastDragTime = 0, dragVelocity = 0;
  let totalDragDist = 0;

  threeViewport?.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    isPointerDown = true;
    isDragging = false;
    totalDragDist = 0;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartProgress = targetProgress;
    lastDragTime = performance.now();
    dragVelocity = 0;
    threeViewport.setPointerCapture(e.pointerId);
  });

  threeViewport?.addEventListener('pointermove', (e) => {
    const rect = threeViewport.getBoundingClientRect();
    mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    if (!isPointerDown) return;
    const now = performance.now();
    const dt = now - lastDragTime || 16;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    totalDragDist = Math.hypot(dx, dy);

    if (totalDragDist > 8) {
      isDragging = true;
      setCursorMode('drag', 'DRAG');
      const projectedDrag = (-dx + dy) / 250;
      const prevProgress = targetProgress;
      targetProgress = dragStartProgress + projectedDrag;

      dragVelocity = (targetProgress - prevProgress) / (dt / 1000);
      lastDragTime = now;
    }
  });

  function endPointerDrag() {
    if (!isPointerDown) return;
    isPointerDown = false;

    // Direct card click: Smooth glide to focus
    if (!isDragging && totalDragDist < 8) {
      raycaster.setFromCamera(mouseVec, camera);
      const visibleHitMeshes = cardObjects.filter(c => c.mainGroup.visible).map(c => c.hitMesh);
      const intersects = raycaster.intersectObjects(visibleHitMeshes);

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object;
        const hitItem = cardObjects.find(c => c.hitMesh === hitMesh);
        if (hitItem) {
          targetProgress = hitItem.index;
          return;
        }
      } else if (hoveredCard) {
        targetProgress = hoveredCard.index;
        return;
      }
    }

    isDragging = false;
    targetProgress += dragVelocity * 0.12;
    setCursorMode('default');
  }

  threeViewport?.addEventListener('pointerup', endPointerDrag);
  threeViewport?.addEventListener('pointercancel', endPointerDrag);

  // Next / Prev Deck Controls
  deckNextBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    targetProgress += 1;
  });

  deckPrevBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    targetProgress -= 1;
  });

  // --------------------------------------------------------------------------
  // 8. KEYBOARD NAVIGATION SUITE
  // --------------------------------------------------------------------------
  window.addEventListener('keydown', (e) => {
    // 1. Escape: Close Modals
    if (e.key === 'Escape') {
      closeAllModals();
      return;
    }

    // 2. Spacebar: Next Project
    if (e.code === 'Space') {
      if (workModal?.classList.contains('active')) {
        e.preventDefault();
        targetProgress += 1;
      }
      return;
    }

    // 3. Arrow Keys: Navigate 3D Reel
    if (workModal?.classList.contains('active')) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        targetProgress += 1;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        targetProgress -= 1;
      }
    }
  });

  // --------------------------------------------------------------------------
  // 10. EDITORIAL MODAL ROUTING (CANVA PRESENTATION SLIDE STYLE)
  // --------------------------------------------------------------------------
  function closeAllModals() {
    workModal?.classList.remove('active');
    aboutModal?.classList.remove('active');
    contactModal?.classList.remove('active');
    // Pause any active videos
    cardObjects.forEach(c => {
      if (c.video) {
        c.video.pause();
      }
    });
    navBracketBtns.forEach(btn => btn.classList.remove('active'));
    setCursorMode('default');
  }

  function setActiveTab(tabName) {
    navBracketBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });
  }

  function openWorkGallery() {
    closeAllModals();
    workModal?.classList.add('active');
    setActiveTab('work');
    isAudioActive = !isMobilePhone;
    if (workAudioBtn) {
      workAudioBtn.textContent = isAudioActive ? '[ AUDIO: ON ]' : '[ AUDIO: OFF ]';
      workAudioBtn.classList.toggle('active', isAudioActive);
    }
    targetProgress = 0;
    currentProgress = 0;
    focusedCardIndex = -1;
    initThreeScene();
    setTimeout(onWindowResize, 50);
  }

  // Work Triggers
  openWorkBtn?.addEventListener('click', openWorkGallery);
  heroOpenWorkBtn?.addEventListener('click', openWorkGallery);
  closeWorkBtn?.addEventListener('click', closeAllModals);

  // Audio Toggle (Mobile / Manual Control)
  if (workAudioBtn) {
    workAudioBtn.textContent = isAudioActive ? '[ AUDIO: ON ]' : '[ AUDIO: OFF ]';
    workAudioBtn.classList.toggle('active', isAudioActive);
    workAudioBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      isAudioActive = !isAudioActive;
      workAudioBtn.textContent = isAudioActive ? '[ AUDIO: ON ]' : '[ AUDIO: OFF ]';
      workAudioBtn.classList.toggle('active', isAudioActive);
      cardObjects.forEach(c => {
        if (c.video) {
          c.video.muted = !isAudioActive;
          if (isAudioActive && c.index === focusedCardIndex) {
            c.video.play().catch(() => {});
          }
        }
      });
    });
  }

  // Automatic Audio Activation for PC / Mac / iPad upon first interaction
  function enableDesktopAudioGesture() {
    if (!isMobilePhone && isAudioActive) {
      cardObjects.forEach(c => {
        if (c.video) c.video.muted = false;
      });
    }
  }
  window.addEventListener('click', enableDesktopAudioGesture, { passive: true });

  // About Triggers
  openAboutBtn?.addEventListener('click', () => {
    closeAllModals();
    aboutModal?.classList.add('active');
    setActiveTab('about');
  });
  closeAboutBtn?.addEventListener('click', closeAllModals);

  // Contact Triggers
  openContactBtn?.addEventListener('click', () => {
    closeAllModals();
    contactModal?.classList.add('active');
    setActiveTab('contact');
  });
  closeContactBtn?.addEventListener('click', closeAllModals);

  // Brand / Home Trigger
  brandHomeBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    closeAllModals();
  });

  // Backdrop close for text drawers
  [aboutModal, contactModal].forEach((overlay) => {
    overlay?.addEventListener('click', (e) => {
      if (e.target === overlay) closeAllModals();
    });
  });

  // --------------------------------------------------------------------------
  // 11. INTERACTIVE PERMANENT COLOR REVEAL CANVAS ENGINE
  // --------------------------------------------------------------------------
  const revealCanvas = document.getElementById('revealCanvas');
  if (revealCanvas) {
    const rCtx = revealCanvas.getContext('2d', { willReadFrequently: false });
    let rWidth = window.innerWidth;
    let rHeight = window.innerHeight;
    let prevX = null;
    let prevY = null;
    let isInitialized = false;

    const bwImage = new Image();
    bwImage.src = 'assets/hero_portrait_bw.jpg';

    function initMonochromeVeil() {
      rWidth = window.innerWidth;
      rHeight = window.innerHeight;
      revealCanvas.width = rWidth;
      revealCanvas.height = rHeight;

      // 1. Fill entire canvas with clean pristine monochrome white backdrop
      rCtx.globalCompositeOperation = 'source-over';
      rCtx.fillStyle = '#ffffff';
      rCtx.fillRect(0, 0, rWidth, rHeight);

      // 2. Draw Black & White Hero Image onto the exact coordinate frame of #framedMedia
      if (framedMedia && bwImage.complete && bwImage.naturalWidth > 0) {
        const rect = framedMedia.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          rCtx.save();
          rCtx.beginPath();
          rCtx.rect(rect.left, rect.top, rect.width, rect.height);
          rCtx.clip();
          rCtx.drawImage(bwImage, rect.left, rect.top, rect.width, rect.height);
          rCtx.restore();
        }
      }

      isInitialized = true;
    }

    bwImage.onload = () => {
      initMonochromeVeil();
    };

    if (bwImage.complete) {
      initMonochromeVeil();
    }

    window.addEventListener('resize', () => {
      // Re-initialize veil if viewport changes
      initMonochromeVeil();
    }, { passive: true });

    // Permanent Color Reveal Brush Function (Feathered Destination-Out Eraser)
    function carveColorReveal(x, y, radius = 85) {
      if (!isInitialized) return;

      rCtx.save();
      rCtx.globalCompositeOperation = 'destination-out';

      const grad = rCtx.createRadialGradient(x, y, radius * 0.3, x, y, radius);
      grad.addColorStop(0.0, 'rgba(0, 0, 0, 1.0)');
      grad.addColorStop(0.7, 'rgba(0, 0, 0, 0.85)');
      grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');

      rCtx.fillStyle = grad;
      rCtx.beginPath();
      rCtx.arc(x, y, radius, 0, Math.PI * 2);
      rCtx.fill();
      rCtx.restore();
    }

    // Continuous Brush Stroke Generator on Mouse Movement
    function handleBrushMove(curX, curY) {
      if (prevX !== null && prevY !== null) {
        const dx = curX - prevX;
        const dy = curY - prevY;
        const dist = Math.hypot(dx, dy);

        if (dist > 1) {
          const steps = Math.min(Math.ceil(dist / 8), 24);
          const baseRadius = Math.max(75, Math.min(140, 150 - dist * 0.2));

          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const px = prevX + dx * t;
            const py = prevY + dy * t;
            carveColorReveal(px, py, baseRadius);
          }
        }
      } else {
        carveColorReveal(curX, curY, 90);
      }

      prevX = curX;
      prevY = curY;
    }

    window.addEventListener('mousemove', (e) => {
      handleBrushMove(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        handleBrushMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    window.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        prevX = e.touches[0].clientX;
        prevY = e.touches[0].clientY;
        carveColorReveal(prevX, prevY, 120);
      }
    }, { passive: true });

    window.addEventListener('mousedown', (e) => {
      carveColorReveal(e.clientX, e.clientY, 150);
    });
  }
});

