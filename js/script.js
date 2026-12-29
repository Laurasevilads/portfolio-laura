(function () {
  "use strict";

  const navLinks = Array.from(document.querySelectorAll(".barra nav a"));
  const sections = navLinks
    .map((link) => ({
      link,
      section: document.querySelector(link.getAttribute("href"))
    }))
    .filter((item) => item.section);

  let scrollTicking = false;

  function setActiveLink(activeLink) {
    navLinks.forEach((link) => {
      const isActive = link === activeLink;
      link.classList.toggle("activo", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveLink() {
    const marker = window.scrollY + window.innerHeight * 0.36;
    let active = sections[0] ? sections[0].link : null;

    sections.forEach((item) => {
      if (item.section.offsetTop <= marker) {
        active = item.link;
      }
    });

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      active = navLinks[navLinks.length - 1];
    }

    setActiveLink(active);
    scrollTicking = false;
  }

  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateActiveLink);
      scrollTicking = true;
    }
  }, { passive: true });
  window.addEventListener("resize", updateActiveLink);
  updateActiveLink();

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("tabindex", "0");
    chip.setAttribute("role", "button");
    chip.setAttribute("aria-pressed", "false");

    function toggleChip() {
      const selected = chip.classList.toggle("marcado");
      chip.setAttribute("aria-pressed", String(selected));
    }

    chip.addEventListener("click", toggleChip);
    chip.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleChip();
      }
    });
  });

  const avatarButton = document.querySelector(".avatar-button");
  if (avatarButton) {
    avatarButton.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    });
  }

  const textPath = document.querySelector(".band textPath");
  if (textPath) {
    let textTicking = false;
    window.addEventListener("scroll", function () {
      if (textTicking) return;
      textTicking = true;
      window.requestAnimationFrame(function () {
        textPath.setAttribute("startOffset", String(-(window.scrollY % 300) / 3));
        textTicking = false;
      });
    }, { passive: true });
  }

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.prepend(progress);

  let progressTicking = false;
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.transform = "scaleX(" + Math.min(1, Math.max(0, ratio)) + ")";
    progressTicking = false;
  }

  window.addEventListener("scroll", function () {
    if (!progressTicking) {
      window.requestAnimationFrame(updateProgress);
      progressTicking = true;
    }
  }, { passive: true });
  updateProgress();

  const revealTargets = document.querySelectorAll(
    "main h2, .card, .project, .timeline-row, .skills, .association-card"
  );

  revealTargets.forEach(function (target, index) {
    target.classList.add("reveal");
    target.dataset.delay = String(index % 4);
  });

  if ("IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -45px" });

    revealTargets.forEach(function (target) {
      revealObserver.observe(target);
    });
  } else {
    revealTargets.forEach(function (target) {
      target.classList.add("is-visible");
    });
  }

  const contactActions = document.querySelector(".contact-actions");
  if (contactActions) {
    const copyButton = document.createElement("button");
    const email = "Laurasevillamarin@gmail.com";
    let resetTimer;

    copyButton.type = "button";
    copyButton.className = "btn";
    copyButton.textContent = "Copiar correo";
    copyButton.setAttribute("aria-live", "polite");
    contactActions.appendChild(copyButton);

    function resetLabel(label) {
      window.clearTimeout(resetTimer);
      copyButton.textContent = label;
      resetTimer = window.setTimeout(function () {
        copyButton.textContent = "Copiar correo";
      }, 2200);
    }

    function legacyCopy() {
      const input = document.createElement("textarea");
      input.value = email;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();

      try {
        document.execCommand("copy");
        resetLabel("Correo copiado");
      } catch (error) {
        resetLabel("Cópialo a mano: " + email);
      } finally {
        input.remove();
      }
    }

    copyButton.addEventListener("click", function () {
      if (!navigator.clipboard || !window.isSecureContext) {
        legacyCopy();
        return;
      }

      navigator.clipboard.writeText(email).then(function () {
        resetLabel("Correo copiado");
      }).catch(legacyCopy);
    });
  }
})();
