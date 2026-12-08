/* ==========================================================================
   APV DISTRIBUTORS — VANILLA JAVASCRIPT BEHAVIOUR
   Loaded with defer. Uses event delegation, IntersectionObserver, and DOM APIs.
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Graceful Image Fallback Handler
     Removes missing <img> files cleanly so studio SVG placeholders stay crisp.
     ------------------------------------------------------------------------ */
  const initImageFallbacks = () => {
    const slotImages = document.querySelectorAll(".media-slot .slot-photo");
    slotImages.forEach((img) => {
      const removeMissing = () => img.remove();
      img.addEventListener("error", removeMissing);
      if (img.complete && img.naturalWidth === 0) {
        removeMissing();
      }
    });
  };

  /* ------------------------------------------------------------------------
     2. Dynamic Product Marquee Builder
     Builds illustrated cards dynamically from an array and clones once for loop.
     ------------------------------------------------------------------------ */
  const buildProductMarquee = () => {
    const track = document.querySelector("#product-marquee");
    if (!track) return;

    const marqueeItems = [
      { title: "Chips", category: "Snacks", image: "images/snacks.jpg", badge: "CHIPS", accent: "#e8ff1a", shape: "pouch" },
      { title: "Fryums", category: "Snacks", image: "images/hero.jpg", badge: "FRYUMS", accent: "#0a3d8f", shape: "pouch" },
      { title: "Packaged Namkeen", category: "Namkeen", image: "images/namkeen.jpg", badge: "NAMKEEN", accent: "#e8ff1a", shape: "pouch" },
      { title: "Soan Papdi & Rasgulla", category: "Sweets", image: "images/sweets.jpg", badge: "SWEETS", accent: "#0a3d8f", shape: "box" },
      { title: "Toffees & Chocolates", category: "Confectionery", image: "images/confectionery.jpg", badge: "CHOCO", accent: "#e8ff1a", shape: "candy" },
      { title: "Rusk & Biscuits", category: "Bakery", image: "images/bakery.jpg", badge: "BAKERY", accent: "#0a3d8f", shape: "box" }
    ];

    const renderVectorArtwork = (item, uniqueId) => {
      const isDarkAccent = item.accent === "#e8ff1a";
      const labelColor = isDarkAccent ? "#050507" : "#ffffff";

      if (item.shape === "candy") {
        return `
          <svg viewBox="0 0 245 162" class="fallback-svg" aria-hidden="true">
            <defs>
              <linearGradient id="${uniqueId}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#191c28"/>
                <stop offset="100%" stop-color="#0b0c10"/>
              </linearGradient>
            </defs>
            <rect width="245" height="162" fill="url(#${uniqueId})"/>
            <circle cx="122" cy="80" r="56" fill="${item.accent}" opacity="0.16"/>
            <ellipse cx="122" cy="82" rx="54" ry="30" fill="${item.accent}" transform="rotate(-10 122 82)"/>
            <polygon points="56,74 72,88 54,102" fill="${item.accent}"/>
            <polygon points="188,62 172,76 190,90" fill="${item.accent}"/>
            <text x="122" y="87" text-anchor="middle" fill="${labelColor}" font-family="Roboto, sans-serif" font-size="15" font-weight="900">${item.badge}</text>
          </svg>
        `;
      }

      if (item.shape === "box") {
        return `
          <svg viewBox="0 0 245 162" class="fallback-svg" aria-hidden="true">
            <defs>
              <linearGradient id="${uniqueId}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#171a26"/>
                <stop offset="100%" stop-color="#0b0c10"/>
              </linearGradient>
            </defs>
            <rect width="245" height="162" fill="url(#${uniqueId})"/>
            <circle cx="122" cy="80" r="56" fill="#e8ff1a" opacity="0.1"/>
            <rect x="64" y="34" width="117" height="94" rx="14" fill="${item.accent}" stroke="#e8ff1a" stroke-opacity="0.45" stroke-width="1.5"/>
            <rect x="76" y="46" width="93" height="18" rx="6" fill="#ffffff" opacity="0.18"/>
            <text x="122" y="96" text-anchor="middle" fill="${labelColor}" font-family="Roboto, sans-serif" font-size="15" font-weight="900">${item.badge}</text>
          </svg>
        `;
      }

      // Default: tilted snack foil pouch
      return `
        <svg viewBox="0 0 245 162" class="fallback-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${uniqueId}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#161924"/>
              <stop offset="100%" stop-color="#0b0c10"/>
            </linearGradient>
          </defs>
          <rect width="245" height="162" fill="url(#${uniqueId})"/>
          <circle cx="122" cy="82" r="54" fill="${item.accent}" opacity="0.15"/>
          <rect x="78" y="24" width="88" height="114" rx="16" fill="${item.accent}" transform="rotate(-4 122 81)"/>
          <line x1="86" y1="38" x2="158" y2="33" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
          <text x="122" y="88" text-anchor="middle" fill="${labelColor}" font-family="Roboto, sans-serif" font-size="15" font-weight="900" transform="rotate(-4 122 81)">${item.badge}</text>
        </svg>
      `;
    };

    const createMarqueeCard = (item, idx, copyIndex) => {
      const article = document.createElement("article");
      article.className = "marquee-card";

      const media = document.createElement("div");
      media.className = "marquee-media media-slot";
      media.innerHTML = renderVectorArtwork(item, `grad-marquee-${idx}-${copyIndex}`);

      const photo = document.createElement("img");
      photo.src = item.image;
      photo.alt = `${item.title} wholesale supply`;
      photo.className = "slot-photo";
      media.appendChild(photo);

      const caption = document.createElement("div");
      caption.className = "marquee-caption";

      const strong = document.createElement("strong");
      strong.textContent = item.title;

      const tag = document.createElement("span");
      tag.textContent = item.category;

      caption.appendChild(strong);
      caption.appendChild(tag);
      article.appendChild(media);
      article.appendChild(caption);

      return article;
    };

    [0, 1].forEach((copyIndex) => {
      marqueeItems.forEach((item, idx) => {
        track.appendChild(createMarqueeCard(item, idx, copyIndex));
      });
    });
  };

  /* ------------------------------------------------------------------------
     3. Interactive Cursor Spotlight on Bento Cards
     ------------------------------------------------------------------------ */
  const initSpotlightCards = () => {
    if (prefersReducedMotion) return;

    document.addEventListener("mousemove", (event) => {
      const card = event.target.closest(".spotlight-card");
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x}%`);
      card.style.setProperty("--my", `${y}%`);
    });
  };

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Menu (Event Delegation)
     ------------------------------------------------------------------------ */
  const initMobileMenu = () => {
    const navbar = document.querySelector(".navbar");
    const menu = document.querySelector("#primary-menu");
    const toggleBtn = document.querySelector(".nav-toggle");
    if (!navbar || !menu || !toggleBtn) return;

    const closeMenu = () => {
      menu.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    navbar.addEventListener("click", (event) => {
      if (event.target.closest(".nav-toggle")) {
        const isOpen = menu.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
        return;
      }

      if (event.target.closest(".nav-link")) {
        closeMenu();
      }
    });
  };

  /* ------------------------------------------------------------------------
     5. FAQ Accordion (Event Delegation, One Open At A Time)
     ------------------------------------------------------------------------ */
  const initFaqAccordion = () => {
    const faqList = document.querySelector(".faq-list");
    if (!faqList) return;

    faqList.addEventListener("click", (event) => {
      const button = event.target.closest(".faq-question");
      if (!button) return;

      const currentItem = button.closest(".faq-item");
      if (!currentItem) return;

      const wasOpen = currentItem.classList.contains("is-open");

      faqList.querySelectorAll(".faq-item").forEach((item) => {
        item.classList.remove("is-open");
        const qBtn = item.querySelector(".faq-question");
        if (qBtn) qBtn.setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        currentItem.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  };

  /* ------------------------------------------------------------------------
     6. Animated Counters (300+, 15, 9) using IntersectionObserver + setInterval
     ------------------------------------------------------------------------ */
  const initCounters = () => {
    const orbitSection = document.querySelector("#orbit");
    const counters = document.querySelectorAll(".counter");
    if (!orbitSection || counters.length === 0) return;

    const animateCounter = (el) => {
      const target = Number(el.dataset.target) || 0;
      const suffix = el.dataset.suffix || "";

      if (prefersReducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      let current = 0;
      const increment = Math.max(1, Math.ceil(target / 30));

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          el.textContent = `${target}${suffix}`;
          clearInterval(timer);
        } else {
          el.textContent = `${current}${suffix}`;
        }
      }, 30);
    };

    let triggered = false;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered) {
            triggered = true;
            counters.forEach(animateCounter);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(orbitSection);
  };

  /* ------------------------------------------------------------------------
     7. Scroll Reveals & Active Nav Highlighting
     ------------------------------------------------------------------------ */
  const initScrollEffects = () => {
    const revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length > 0 && !prefersReducedMotion) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    if (sections.length > 0 && navLinks.length > 0) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  };

  /* ------------------------------------------------------------------------
     8. Tappable Interest Pills + Enquiry Form Validation & Mailto Link
     ------------------------------------------------------------------------ */
  const initEnquiryForm = () => {
    const form = document.querySelector("#enquiry-form");
    const pillContainer = document.querySelector(".interest-pills");
    if (!form) return;

    const selectedItems = new Set();

    if (pillContainer) {
      pillContainer.addEventListener("click", (event) => {
        const pill = event.target.closest(".interest-pill");
        if (!pill) return;

        const itemLabel = pill.dataset.item || pill.textContent;
        const isSelected = pill.classList.toggle("is-selected");
        if (isSelected) {
          selectedItems.add(itemLabel);
        } else {
          selectedItems.delete(itemLabel);
        }
      });
    }

    const nameInput = document.querySelector("#full-name");
    const phoneInput = document.querySelector("#phone-number");
    const emailInput = document.querySelector("#email-address");
    const typeSelect = document.querySelector("#enquiry-type");
    const messageInput = document.querySelector("#shop-message");
    const errorName = document.querySelector("#error-name");
    const errorPhone = document.querySelector("#error-phone");
    const errorEmail = document.querySelector("#error-email");
    const statusBox = document.querySelector("#form-status");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let isValid = true;
      const nameVal = nameInput ? nameInput.value.trim() : "";
      const rawPhone = phoneInput ? phoneInput.value.replace(/\D/g, "") : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";

      if (nameVal.length < 2) {
        if (nameInput) nameInput.classList.add("input-error");
        if (errorName) errorName.textContent = "Please enter your name.";
        isValid = false;
      } else {
        if (nameInput) nameInput.classList.remove("input-error");
        if (errorName) errorName.textContent = "";
      }

      const normalizedPhone =
        rawPhone.length === 12 && rawPhone.startsWith("91") ? rawPhone.slice(2) : rawPhone;

      if (normalizedPhone.length !== 10) {
        if (phoneInput) phoneInput.classList.add("input-error");
        if (errorPhone) errorPhone.textContent = "Please enter a valid 10-digit phone number.";
        isValid = false;
      } else {
        if (phoneInput) phoneInput.classList.remove("input-error");
        if (errorPhone) errorPhone.textContent = "";
      }

      if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (emailInput) emailInput.classList.add("input-error");
        if (errorEmail) errorEmail.textContent = "Please enter a valid email address or leave blank.";
        isValid = false;
      } else {
        if (emailInput) emailInput.classList.remove("input-error");
        if (errorEmail) errorEmail.textContent = "";
      }

      if (!isValid) {
        if (statusBox) statusBox.textContent = "";
        return;
      }

      const enquiryType = typeSelect ? typeSelect.value : "Retailer Enquiry";
      const messageText = messageInput ? messageInput.value.trim() : "";
      const pickedCategories = selectedItems.size > 0 ? Array.from(selectedItems).join(", ") : "All categories";

      const subject = encodeURIComponent(`APV Distributors Enquiry: ${enquiryType}`);
      const bodyLines = [
        `Name: ${nameVal}`,
        `Phone: ${normalizedPhone}`,
        `Email: ${emailVal || "Not provided"}`,
        `Enquiry Type: ${enquiryType}`,
        `Categories Interested: ${pickedCategories}`,
        `Details: ${messageText || "Please contact me regarding wholesale supply."}`
      ];
      const mailtoHref = `mailto:Apv.Distributors@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      if (statusBox) {
        statusBox.textContent = "Enquiry prepared! ";
        const mailLink = document.createElement("a");
        mailLink.href = mailtoHref;
        mailLink.textContent = "Click here to open your email app";
        statusBox.appendChild(mailLink);
      }

      window.location.href = mailtoHref;
    });
  };

  /* ------------------------------------------------------------------------
     9. Back to Top Button
     ------------------------------------------------------------------------ */
  const initBackToTop = () => {
    const backBtn = document.querySelector("#back-to-top");
    if (!backBtn) return;

    window.addEventListener("scroll", () => {
      backBtn.classList.toggle("is-visible", window.scrollY > 400);
    });

    backBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  };

  /* ------------------------------------------------------------------------
     Initialise App
     ------------------------------------------------------------------------ */
  buildProductMarquee();
  initImageFallbacks();
  initSpotlightCards();
  initMobileMenu();
  initFaqAccordion();
  initCounters();
  initScrollEffects();
  initEnquiryForm();
  initBackToTop();
})();