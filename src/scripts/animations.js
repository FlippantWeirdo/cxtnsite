import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion) {
  // --- Hero entrance -----------------------------------------------
  const heroEls = gsap.utils.toArray("[data-hero]");
  if (heroEls.length) {
    gsap.set(heroEls, { autoAlpha: 0, y: 34 });
    gsap.to(heroEls, {
      autoAlpha: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
      delay: 0.15,
    });
  }

  // --- Hero title typewriter ---------------------------------------
  const titleEl = document.querySelector("[data-typewriter]");
  if (titleEl) {
    const segs = gsap.utils.toArray(".tw", titleEl);
    const caret = titleEl.querySelector(".tw-caret");
    const texts = segs.map((s) => s.dataset.tw ?? s.textContent);

    // Reserve exactly the height the finished title occupies before the
    // segments are cleared, so typing never reflows the copy below it. A
    // fixed CSS min-height can't do this: the line count changes with the
    // viewport. Measured after fonts settle so the metrics are final.
    const start = () => {
      // Park the caret where it ends up once typing finishes. Left in place
      // it sits after the line blocks and claims a line of its own, which
      // would over-reserve the title by one line.
      if (caret && segs.length) segs[segs.length - 1].after(caret);
      titleEl.style.minHeight = `${titleEl.getBoundingClientRect().height}px`;
      segs.forEach((s) => (s.textContent = ""));
      titleEl.classList.add("typing");
      setTimeout(typeChar, 300);
    };

    let si = 0;
    let ci = 0;
    const typeChar = () => {
      if (si >= segs.length) {
        titleEl.classList.replace("typing", "done");
        // Full text is back — let the element size itself again so the
        // reserved pixel height can't go stale on resize.
        titleEl.style.minHeight = "";
        return;
      }
      const seg = segs[si];
      const full = texts[si];
      // Keep the caret at the end of the text currently being typed.
      if (ci === 0 && caret) seg.after(caret);
      if (ci < full.length) {
        seg.textContent = full.slice(0, ++ci);
        setTimeout(typeChar, 34 + Math.random() * 28);
      } else {
        si++;
        ci = 0;
        setTimeout(typeChar, 110);
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(start);
    } else {
      start();
    }
  }

  // Slow Ken Burns drift on the hero image.
  const heroImg = document.querySelector("[data-hero-img]");
  if (heroImg) {
    gsap.fromTo(
      heroImg,
      { scale: 1.12 },
      { scale: 1, duration: 2.4, ease: "power2.out" }
    );
    gsap.to(heroImg, {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  // --- Generic reveal-on-scroll ------------------------------------
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true,
      },
    });
  });

  // --- Voltage capability bars --------------------------------------
  gsap.utils.toArray("[data-bar]").forEach((bar) => {
    gsap.to(bar, {
      scaleX: 1,
      duration: 1.2,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: bar,
        start: "top 88%",
        once: true,
      },
    });
  });

  // --- Delivery process line ----------------------------------------
  const processLine = document.querySelector("[data-process-line]");
  if (processLine) {
    gsap.to(processLine, {
      scaleX: 1,
      duration: 1.6,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: processLine,
        start: "top 85%",
        once: true,
      },
    });
  }

  // --- Stat counters --------------------------------------------------
  gsap.utils.toArray("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const counter = { value: 0 };
    gsap.to(counter, {
      value: target,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
      onUpdate: () => {
        el.textContent =
          target % 1 === 0
            ? Math.round(counter.value).toString()
            : counter.value.toFixed(1);
      },
    });
  });
} else {
  // Reduced motion: make sure counters show final values.
  document.querySelectorAll("[data-count]").forEach((el) => {
    el.textContent = el.dataset.count;
  });
}

// Header border once the page is scrolled (cheap, runs regardless).
const header = document.getElementById("site-header");
const onScroll = () => {
  header?.classList.toggle("is-scrolled", scrollY > 10);
};
onScroll();
addEventListener("scroll", onScroll, { passive: true });
