/* Premium cinematic interactions for the portfolio.
   Notes:
   - Contact form is client-side only (mailto) for easy Netlify/Vercel deployment.
   - Replace placeholder YouTube video IDs in index.html with real ones for your showreel grid.
*/

(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Year
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Custom cursor glow
  const cursor = $("#cursor");
  const glow = $("#cursorGlow");
  if (cursor && glow && window.matchMedia && !window.matchMedia("(pointer: coarse)").matches) {
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let gx = x;
    let gy = y;

    window.addEventListener("mousemove", (e) => {
      x = e.clientX;
      y = e.clientY;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });

    const tick = () => {
      gx += (x - gx) * 0.12;
      gy += (y - gy) * 0.12;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    // Cursor emphasis on interactive elements
    const setCursorSize = (active) => {
      cursor.style.opacity = active ? "1" : ".8";
      cursor.style.transform += active ? " scale(1.25)" : " scale(1)";
    };
    $$("a,button,input,textarea").forEach((el) => {
      el.addEventListener("mouseenter", () => setCursorSize(true));
      el.addEventListener("mouseleave", () => setCursorSize(false));
    });
  }

  // Mobile drawer
  const drawer = $("#drawer");
  const menuBtn = $("#menuBtn");
  const drawerClose = $("#drawerClose");
  const drawerBackdrop = $("#drawerBackdrop");

  const setDrawer = (open) => {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (menuBtn && drawer) menuBtn.addEventListener("click", () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawer(false));
  $$("[data-drawer-link]").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  // Typing effect (subtle)
  const typeTarget = $("#typeTarget");
  const typePhrases = ["Director", "Actor", "Editor", "Script Writer", "Content Creator"];
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function typeLoop() {
    if (!typeTarget || prefersReduced) {
      const staticEl = $(".hero__subtitleStatic");
      if (staticEl) staticEl.style.display = "inline";
      if (typeTarget) typeTarget.style.display = "none";
      return;
    }

    while (true) {
      for (const phrase of typePhrases) {
        typeTarget.textContent = "";
        await sleep(300);
        for (let i = 0; i < phrase.length; i++) {
          typeTarget.textContent = phrase.slice(0, i + 1);
          await sleep(38);
        }
        await sleep(900);
        for (let i = phrase.length; i >= 0; i--) {
          typeTarget.textContent = phrase.slice(0, i);
          await sleep(22);
        }
      }
    }
  }
  typeLoop();

  // Video modal
  const videoModal = $("#videoModal");
  const videoFrame = $("#videoFrame");
  const modalBackdrop = $("#modalBackdrop");
  const modalClose = $("#modalClose");

  const closeModal = () => {
    if (!videoModal || !videoFrame) return;
    videoModal.classList.remove("is-open");
    videoModal.setAttribute("aria-hidden", "true");
    videoFrame.src = "";
    document.body.style.overflow = "";
  };

  const openVideo = (id) => {
    if (!videoModal || !videoFrame) return;

    // Avoid YouTube embed issues when the site is opened as a local file.
    if (window.location.protocol === "file:") {
      window.open(`https://youtu.be/${id}`, "_blank", "noopener,noreferrer");
      return;
    }

    const url = new URL(`https://www.youtube.com/embed/${id}`);
    url.searchParams.set("autoplay", "1");
    url.searchParams.set("rel", "0");
    url.searchParams.set("modestbranding", "1");

    videoFrame.src = url.toString();
    videoModal.classList.add("is-open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  $$(".reelCard").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-video-id");
      if (id) openVideo(id);
    });
  });

  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  if (modalClose) modalClose.addEventListener("click", closeModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Skills bars animation (GSAP)
  if (window.gsap && window.ScrollTrigger && !prefersReduced) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%" },
      });
    });

    $$(".skillBar").forEach((bar) => {
      const level = Math.max(0, Math.min(100, Number(bar.getAttribute("data-level") || 0)));
      const fill = $(".skillBar__fill", bar);
      if (!fill) return;
      gsap.to(fill, {
        width: `${level}%`,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: bar, start: "top 85%" },
      });
    });

    // Intro fade out
    const intro = $("#intro");
    if (intro) {
      gsap.to(intro, {
        opacity: 0,
        duration: 0.9,
        delay: 0.5,
        ease: "power2.out",
        onComplete: () => {
          intro.style.display = "none";
        },
      });
    }
  } else {
    // No GSAP or reduced motion: still hide intro quickly
    const intro = $("#intro");
    if (intro) {
      setTimeout(() => {
        intro.style.opacity = "0";
        intro.style.transition = "opacity .5s ease";
        setTimeout(() => (intro.style.display = "none"), 520);
      }, 350);
    }
    // Also show reveals without animation
    $$(".reveal").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    $$(".skillBar__fill").forEach((fill) => {
      const bar = fill.closest(".skillBar");
      if (!bar) return;
      const level = Math.max(0, Math.min(100, Number(bar.getAttribute("data-level") || 0)));
      fill.style.width = `${level}%`;
    });
  }

  // Contact form (mailto fallback)
  const form = $("#contactForm");
  const formNote = $("#formNote");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const message = String(fd.get("message") || "").trim();

      if (formNote) formNote.textContent = "Opening your email app…";

      const subject = encodeURIComponent(`Portfolio inquiry — ${name || "New message"}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:reddyvijayreddy8495@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Optional background music toggle (requires you to add an audio file at assets/cinematic.mp3)
  const audioToggle = $("#audioToggle");
  let audio;
  let audioReady = false;

  function ensureAudio() {
    if (audioReady) return true;
    audio = new Audio("assets/cinematic.mp3");
    audio.loop = true;
    audio.volume = 0.25;
    audio.addEventListener("canplaythrough", () => {
      audioReady = true;
    });
    audio.addEventListener("error", () => {
      audioReady = false;
      if (audioToggle) audioToggle.style.display = "none";
    });
    return true;
  }

  if (audioToggle) {
    ensureAudio();
    audioToggle.addEventListener("click", async () => {
      ensureAudio();
      if (!audio) return;
      const pressed = audioToggle.getAttribute("aria-pressed") === "true";
      try {
        if (pressed) {
          audio.pause();
          audioToggle.setAttribute("aria-pressed", "false");
          $(".audio__text", audioToggle).textContent = "Music: Off";
        } else {
          await audio.play();
          audioToggle.setAttribute("aria-pressed", "true");
          $(".audio__text", audioToggle).textContent = "Music: On";
        }
      } catch {
        if (formNote) formNote.textContent = "Browser blocked autoplay. Tap again to play.";
      }
    });
  }
})();
