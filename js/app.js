/* ==========================================
   BJORN ELSA
   APP.JS
========================================== */

gsap.registerPlugin(ScrollTrigger);

/* ==========================================
   CURSOR
========================================== */

const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let ringX = mouseX;
let ringY = mouseY;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  gsap.set(dot, {
    x: mouseX,
    y: mouseY
  });
});

gsap.ticker.add(() => {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;

  gsap.set(ring, {
    x: ringX,
    y: ringY
  });
});

/* ==========================================
   CURSOR HOVER STATES
========================================== */

const hoverItems = document.querySelectorAll(
  "a, button, .archive-item, .look"
);

hoverItems.forEach(item => {

  item.addEventListener("mouseenter", () => {

    gsap.to(".cursor-ring", {
      width: 90,
      height: 90,
      marginLeft: -25,
      marginTop: -25,
      duration: 0.4,
      ease: "power3.out"
    });

  });

  item.addEventListener("mouseleave", () => {

    gsap.to(".cursor-ring", {
      width: 40,
      height: 40,
      marginLeft: 0,
      marginTop: 0,
      duration: 0.4,
      ease: "power3.out"
    });

  });

});

/* ==========================================
   LOADER
========================================== */

const loaderWords =
document.querySelectorAll(".loader-word");

let loaderIndex = 0;

loaderWords.forEach(word => {
  gsap.set(word, {
    opacity: 0,
    y: 30
  });
});

function playLoader() {

  if (loaderIndex >= loaderWords.length) {

    gsap.to(".loader", {
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      onComplete() {

        document.querySelector(".loader").remove();

        startSiteAnimations();

      }
    });

    return;
  }

  const current = loaderWords[loaderIndex];

  gsap.timeline()

    .to(current, {
      opacity: 1,
      y: 0,
      duration: 0.25
    })

    .to(current, {
      opacity: 0,
      y: -30,
      duration: 0.25,
      delay: 0.15,
      onComplete() {

        loaderIndex++;
        playLoader();

      }
    });

}

playLoader();

/* ==========================================
   INITIAL STATES
========================================== */

gsap.set(".hero-left", {
  opacity: 0,
  y: 80
});

gsap.set(".hero-right", {
  opacity: 0,
  y: 80
});

gsap.set(".section-label", {
  opacity: 0,
  y: 40
});

gsap.set(".look", {
  opacity: 0,
  y: 80
});

gsap.set(".campaign-copy", {
  opacity: 0,
  y: 80
});

gsap.set(".campaign-image", {
  opacity: 0,
  scale: 1.08
});

gsap.set(".quote-wall h2", {
  opacity: 0,
  y: 80
});

gsap.set(".stat", {
  opacity: 0,
  y: 80
});

gsap.set(".archive-item", {
  opacity: 0,
  y: 40
});

gsap.set(".archive-right", {
  opacity: 0,
  x: 100
});

gsap.set(".booking-left", {
  opacity: 0,
  y: 80
});

gsap.set(".booking-right", {
  opacity: 0,
  y: 80
});

gsap.set(".end-card h2", {
  opacity: 0,
  y: 80
});

gsap.set(".end-card-img", {
  opacity: 0,
  scale: 1.08
});

gsap.set(".model-note-number", {
  opacity: 0,
  y: 60
});

gsap.set(".model-note-copy p", {
  opacity: 0,
  y: 60
});

/* ==========================================
   START SITE
========================================== */

function startSiteAnimations() {

  heroAnimation();
  editorialAnimation();
  modelNoteAnimation();
  campaignAnimation();
  quoteAnimation();
  statsAnimation();
  archiveAnimation();
  contactAnimation();
  endCardAnimation();

}

/* ==========================================
   HERO
========================================== */

function heroAnimation() {

  gsap.timeline()

    .to(".hero-left", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power4.out"
    })

    .to(".hero-right", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power4.out"
    }, "-=0.8");

}

/* ==========================================
   MODEL NOTE
========================================== */

function modelNoteAnimation() {

  gsap.to(".model-note-number", {

    opacity: 0.08,
    y: 0,
    duration: 1,
    ease: "power4.out",
    scrollTrigger: {

      trigger: ".model-note",
      start: "top 80%"

    }

  });

  gsap.to(".model-note-copy p", {

    opacity: 1,
    y: 0,
    duration: 1.2,
    delay: 0.15,
    ease: "power4.out",
    scrollTrigger: {

      trigger: ".model-note",
      start: "top 80%"

    }

  });

}

/* ==========================================
   HERO BG
========================================== */

gsap.to(".hero-bg", {

  yPercent: -15,

  ease: "none",

  scrollTrigger: {

    trigger: ".hero",

    start: "top top",

    end: "bottom top",

    scrub: true

  }

});

/* ==========================================
   EDITORIAL
========================================== */

function editorialAnimation() {

  gsap.utils.toArray(".look").forEach(item => {

    gsap.to(item, {

      opacity: 1,

      y: 0,

      duration: 1,

      ease: "power4.out",

      scrollTrigger: {

        trigger: item,

        start: "top 85%"

      }

    });

  });

}

/* ==========================================
   IMAGE PARALLAX
========================================== */

gsap.utils.toArray(".look img").forEach(img => {

  gsap.to(img, {

    yPercent: -12,

    ease: "none",

    scrollTrigger: {

      trigger: img,

      start: "top bottom",

      end: "bottom top",

      scrub: true

    }

  });

});

/* ==========================================
   MARQUEE SPEED
========================================== */

const marquee =
document.querySelector(".runway-track");

if (marquee) {

  gsap.to(marquee, {

    xPercent: -25,

    ease: "none",

    scrollTrigger: {

      trigger: ".runway-wall",

      scrub: true

    }

  });

}

/* ==========================================
   CAMPAIGNS
========================================== */

function campaignAnimation() {

  gsap.utils.toArray(".campaign").forEach(section => {

    const image =
      section.querySelector(".campaign-image");

    const copy =
      section.querySelector(".campaign-copy");

    gsap.to(image, {

      opacity: 1,

      scale: 1,

      duration: 1.2,

      ease: "power4.out",

      scrollTrigger: {

        trigger: section,

        start: "top 75%"

      }

    });

    gsap.to(copy, {

      opacity: 1,

      y: 0,

      duration: 1,

      ease: "power4.out",

      scrollTrigger: {

        trigger: section,

        start: "top 75%"

      }

    });

  });

}

/* ==========================================
   QUOTE
========================================== */

function quoteAnimation() {

  gsap.to(".quote-wall h2", {

    opacity: 1,

    y: 0,

    duration: 1.4,

    ease: "power4.out",

    scrollTrigger: {

      trigger: ".quote-wall",

      start: "top 70%"

    }

  });

}

/* ==========================================
   STATS
========================================== */

function statsAnimation() {

  gsap.utils.toArray(".stat").forEach(stat => {

    gsap.to(stat, {

      opacity: 1,

      y: 0,

      duration: 1,

      ease: "power4.out",

      scrollTrigger: {

        trigger: stat,

        start: "top 85%"

      }

    });

  });

}

/* ==========================================
   ARCHIVE
========================================== */

function archiveAnimation() {

  gsap.to(".archive-right", {

    opacity: 1,

    x: 0,

    duration: 1.2,

    ease: "power4.out",

    scrollTrigger: {

      trigger: ".archive",

      start: "top 70%"

    }

  });

  gsap.utils.toArray(".archive-item")
    .forEach((item, index) => {

      gsap.to(item, {

        opacity: 0.35,

        y: 0,

        duration: 0.8,

        delay: index * 0.08,

        scrollTrigger: {

          trigger: ".archive",

          start: "top 70%"

        }

      });

    });

}

/* ==========================================
   CONTACT
========================================== */

function contactAnimation() {

  gsap.to(".booking-left", {

    opacity: 1,

    y: 0,

    duration: 1,

    ease: "power4.out",

    scrollTrigger: {

      trigger: ".contact",

      start: "top 75%"

    }

  });

  gsap.to(".booking-right", {

    opacity: 1,

    y: 0,

    duration: 1,

    delay: 0.2,

    ease: "power4.out",

    scrollTrigger: {

      trigger: ".contact",

      start: "top 75%"

    }

  });

}

/* ==========================================
   END CARD
========================================== */

function endCardAnimation() {

  gsap.to(".end-card-img", {

    opacity: 0.25,

    scale: 1,

    duration: 1.6,

    ease: "power4.out",

    scrollTrigger: {

      trigger: ".end-card",

      start: "top 75%"

    }

  });

  gsap.to(".end-card h2", {

    opacity: 0.06,

    y: 0,

    duration: 1.4,

    delay: 0.15,

    ease: "power4.out",

    scrollTrigger: {

      trigger: ".end-card",

      start: "top 70%"

    }

  });

}

/* ==========================================
   ARCHIVE IMAGE SWAP
========================================== */

const archivePreview =
document.getElementById("archivePreview");

const archiveItemsSwap =
document.querySelectorAll(".archive-item");

archiveItemsSwap.forEach(item => {

  item.addEventListener("mouseenter", () => {

    const newImage =
      item.dataset.image;

    gsap.to(archivePreview, {
      opacity: 0,
      duration: 0.2,
      onComplete() {

        archivePreview.src = newImage;

        gsap.to(archivePreview, {
          opacity: 1,
          duration: 0.4
        });

      }
    });

  });

});

/* ==========================================
   MENU OVERLAY
========================================== */

const menuTrigger =
document.querySelector(".menu-trigger");

const menuOverlay =
document.querySelector(".menu-overlay");

const menuClose =
document.querySelector(".menu-close");

const menuItems =
document.querySelectorAll(".menu-item");

const menuCities =
document.querySelector(".menu-cities");

let menuOpen = false;
let menuTl = null;

/* Set initial states */
gsap.set(menuItems, { y: 120, opacity: 0 });
gsap.set(menuCities, { opacity: 0 });
gsap.set(menuClose, { opacity: 0 });

const menuContent = document.querySelector(".menu-overlay-inner");

function openMenu() {

  if (menuOpen) return;
  menuOpen = true;

  /* Kill any running menu timeline */
  if (menuTl) menuTl.kill();

  document.body.style.overflow = "hidden";

  menuOverlay.classList.add("open");

  menuTl = gsap.timeline();

  menuTl.to(menuOverlay, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: "power4.inOut"
  })

  .to("body > *:not(.menu-overlay):not(.loader):not(.grain)", {
    scale: 0.96,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.4")

  .to(menuClose, {
    opacity: 1,
    duration: 0.4
  }, "-=0.3")

  .to(menuItems, {
    y: 0,
    opacity: 1,
    duration: 0.6,
    stagger: 0.08,
    ease: "power4.out"
  }, "-=0.3")

  .to(menuCities, {
    opacity: 1,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.3");

}

function closeMenu() {

  if (!menuOpen) return;
  menuOpen = false;

  /* Kill any running menu timeline */
  if (menuTl) menuTl.kill();

  menuTl = gsap.timeline({
    onComplete() {

      menuOverlay.classList.remove("open");
      document.body.style.overflow = "";
      gsap.set(menuOverlay, { y: "-100%" });

    }
  });

  menuTl.to(menuItems, {
    y: 80,
    opacity: 0,
    duration: 0.3,
    stagger: 0.03,
    ease: "power3.in"
  })

  .to(menuClose, {
    opacity: 0,
    duration: 0.2
  }, "-=0.2")

  .to(menuCities, {
    opacity: 0,
    duration: 0.2
  }, "-=0.2")

  .to(menuOverlay, {
    opacity: 0,
    y: "-100%",
    duration: 0.6,
    ease: "power4.inOut"
  }, "-=0.1")

  .to("body > *:not(.menu-overlay):not(.loader):not(.grain)", {
    scale: 1,
    duration: 0.5,
    ease: "power3.out"
  }, "-=0.3");

}

menuTrigger.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);

/* Close on menu item click */
menuItems.forEach(item => {
  item.addEventListener("click", () => {
    closeMenu();
  });
});

/* Close on Escape */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuOpen) {
    closeMenu();
  }
});

/* ==========================================
   HERO IMAGE SCALE
========================================== */

gsap.to(".hero-right img", {

  scale: 1.15,

  ease: "none",

  scrollTrigger: {

    trigger: ".hero",

    start: "top top",

    end: "bottom top",

    scrub: true

  }

});

/* ==========================================
   REFRESH
========================================== */

window.addEventListener("load", () => {

  ScrollTrigger.refresh();

});