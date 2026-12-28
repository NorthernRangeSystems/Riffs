// assets/js/script.js
// Riff's Department Store - Site-wide JavaScript

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==================================================================
     1. MOBILE MENU
  ================================================================== */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");

  function setMobileMenu(open) {
    if (!menuBtn || !mobileMenu) return;

    mobileMenu.classList.toggle("hidden", !open);
    iconOpen?.classList.toggle("hidden", open);
    iconClose?.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      setMobileMenu(mobileMenu.classList.contains("hidden"));
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
        setMobileMenu(false);
        menuBtn.focus();
      }
    });

    document.addEventListener("click", event => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (mobileMenu.classList.contains("hidden")) return;
      if (mobileMenu.contains(target) || menuBtn.contains(target)) return;
      setMobileMenu(false);
    });

    window.addEventListener("resize", () => {
      if (window.getComputedStyle(menuBtn).display === "none") setMobileMenu(false);
    }, { passive: true });
  }

  /* ==================================================================
     2. SMOOTH SCROLLING
  ================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.getElementById(targetId.slice(1));
      if (!target) return;

      event.preventDefault();
      const headerHeight = document.querySelector("header")?.offsetHeight || 80;
      const scrollY = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

      window.scrollTo({
        top: scrollY,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });

      if (history.pushState) history.pushState(null, "", targetId);
    });
  });

  /* ==================================================================
     3. FADE-IN ON SCROLL
  ================================================================== */
  const fadeElements = document.querySelectorAll(".fade-in");
  if (fadeElements.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const fadeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    fadeElements.forEach(el => fadeObserver.observe(el));
  } else {
    fadeElements.forEach(el => el.classList.add("visible"));
  }

  /* ==================================================================
     4. HEADER SHADOW ON SCROLL
  ================================================================== */
  const header = document.querySelector("header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ==================================================================
     5. LOCATIONS LIST TOGGLE
  ================================================================== */
  const toggleBtn = document.getElementById("locations-toggle");
  const locationsList = document.getElementById("locations-list");
  const toggleIcon = document.getElementById("toggle-icon");

  function setLocationsList(open) {
    if (!toggleBtn || !locationsList || !toggleIcon) return;

    if (!open && locationsList.contains(document.activeElement)) toggleBtn.focus();
    locationsList.inert = !open;
    locationsList.classList.toggle("open", open);
    locationsList.style.maxHeight = open ? `${locationsList.scrollHeight + 40}px` : "0px";
    toggleIcon.style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
    toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggleBtn && locationsList && toggleIcon) {
    const initializeLocationsList = () => {
      if (locationsList.dataset.initialized === "true" || locationsList.children.length === 0) return;

      locationsList.dataset.initialized = "true";
      setLocationsList(false);

      toggleBtn.addEventListener("click", () => {
        setLocationsList(!locationsList.classList.contains("open"));
      });
    };

    document.addEventListener("riffs:locations-populated", initializeLocationsList);

    const waitForGrid = setInterval(() => {
      initializeLocationsList();
      if (locationsList.dataset.initialized === "true") clearInterval(waitForGrid);
    }, 100);

    setTimeout(() => clearInterval(waitForGrid), 5000);

    window.addEventListener("resize", () => {
      if (locationsList.classList.contains("open")) {
        locationsList.style.maxHeight = `${locationsList.scrollHeight + 40}px`;
      }
    }, { passive: true });
  }

  /* ==================================================================
     6. DEPARTMENT CARDS
  ================================================================== */
  const departmentCards = document.querySelectorAll(".department-card");
  if (departmentCards.length) {
    const syncDepartmentCards = () => {
      const desktop = window.innerWidth >= 1024;
      departmentCards.forEach(card => {
        if (desktop) {
          card.setAttribute("open", "");
        } else {
          card.removeAttribute("open");
        }
      });
    };

    syncDepartmentCards();

    departmentCards.forEach(card => {
      card.querySelector("summary")?.addEventListener("click", event => {
        if (window.innerWidth >= 1024) event.preventDefault();
      });

      card.addEventListener("toggle", () => {
        if (window.innerWidth >= 1024) {
          if (!card.open) requestAnimationFrame(() => card.setAttribute("open", ""));
          return;
        }

        if (!card.open) return;
        departmentCards.forEach(otherCard => {
          if (otherCard !== card) otherCard.removeAttribute("open");
        });
      });
    });

    window.addEventListener("resize", syncDepartmentCards, { passive: true });
  }

  /* ==================================================================
     7. FAQ CARDS
  ================================================================== */
  const faqCards = document.querySelectorAll(".faq-list details");
  if (faqCards.length) {
    const syncFaqCards = () => {
      const desktop = window.innerWidth >= 1024;
      faqCards.forEach(card => {
        if (desktop) {
          card.setAttribute("open", "");
        } else {
          card.removeAttribute("open");
        }
      });
    };

    syncFaqCards();

    faqCards.forEach(card => {
      card.querySelector("summary")?.addEventListener("click", event => {
        if (window.innerWidth >= 1024) event.preventDefault();
      });

      card.addEventListener("toggle", () => {
        if (window.innerWidth >= 1024) {
          if (!card.open) requestAnimationFrame(() => card.setAttribute("open", ""));
          return;
        }

        if (!card.open) return;
        faqCards.forEach(otherCard => {
          if (otherCard !== card) otherCard.removeAttribute("open");
        });
      });
    });

    window.addEventListener("resize", syncFaqCards, { passive: true });
  }

  /* ==================================================================
     8. CONTACT PREVIEW
  ================================================================== */
  const contactDialog = document.getElementById("contact-dialog");
  const contactPanel = contactDialog?.querySelector(".site-dialog-panel");
  let contactReturnFocus = null;

  function openContactDialog(trigger) {
    if (!contactDialog) return;
    contactReturnFocus = trigger;
    contactDialog.hidden = false;
    document.body.classList.add("dialog-open");
    requestAnimationFrame(() => contactPanel?.focus());
  }

  function closeContactDialog() {
    if (!contactDialog || contactDialog.hidden) return;
    contactDialog.hidden = true;
    document.body.classList.remove("dialog-open");
    contactReturnFocus?.focus();
  }

  document.querySelectorAll("[data-contact-open]").forEach(trigger => {
    trigger.addEventListener("click", () => openContactDialog(trigger));
  });

  contactDialog?.querySelectorAll("[data-dialog-close]").forEach(trigger => {
    trigger.addEventListener("click", closeContactDialog);
  });

  /* ==================================================================
     9. NEWSLETTER SIGNUP
     The button is a link to Mailchimp's hosted signup page. The designed
     Mailchimp popup is used when it can be, but Mailchimp shows it only once
     per visitor, so anyone who has already had it follows the link instead.
  ================================================================== */
  const newsletterBtn = document.getElementById("newsletter-signup");
  const newsletterDialog = document.getElementById("newsletter-dialog");
  const newsletterPanel = newsletterDialog?.querySelector(".site-dialog-panel");
  const newsletterDialogStatus = document.getElementById("newsletter-dialog-status");
  const newsletterLoader = newsletterDialog?.querySelector(".newsletter-loader");
  let newsletterTimer = null;
  let newsletterRequested = false;

  function setNewsletterDialog(open) {
    if (!newsletterDialog) return;
    newsletterDialog.hidden = !open;
    document.body.classList.toggle("dialog-open", open);
    if (open) requestAnimationFrame(() => newsletterPanel?.focus());
  }

  function mailchimpAlreadySeen() {
    try {
      return Object.keys(window.localStorage).some(key => /^mcforms-\d+-viewedVariations$/.test(key));
    } catch {
      return true; // Storage is blocked, so the popup cannot be relied on.
    }
  }

  function mailchimpPopupIsVisible() {
    return Array.from(document.querySelectorAll(".mcforms-wrapper")).some(wrapper => {
      const step = wrapper.shadowRoot?.querySelector("form.step.visible");
      return Boolean(step && step.getClientRects().length);
    });
  }

  function newsletterPopupFailed() {
    window.clearInterval(newsletterTimer);
    if (newsletterDialogStatus) newsletterDialogStatus.textContent = "The popup could not open. Use the button below to sign up.";
    if (newsletterLoader) newsletterLoader.hidden = true;
  }

  newsletterDialog?.querySelectorAll("[data-newsletter-close]").forEach(trigger => {
    trigger.addEventListener("click", () => {
      setNewsletterDialog(false);
      newsletterBtn?.focus();
    });
  });
  newsletterDialog?.querySelector(".newsletter-dialog-fallback")?.addEventListener("click", () => setNewsletterDialog(false));

  newsletterBtn?.addEventListener("click", event => {
    const popupSrc = newsletterBtn.dataset.mailchimpSrc;
    const opensElsewhere = event.ctrlKey || event.metaKey || event.shiftKey;
    if (!popupSrc || !newsletterDialog || opensElsewhere || newsletterRequested || mailchimpAlreadySeen()) return;

    event.preventDefault();
    newsletterRequested = true;
    setNewsletterDialog(true);

    const script = document.createElement("script");
    script.src = popupSrc;
    script.async = true;
    script.addEventListener("error", newsletterPopupFailed);
    document.body.appendChild(script);

    const started = Date.now();
    newsletterTimer = window.setInterval(() => {
      if (mailchimpPopupIsVisible()) {
        window.clearInterval(newsletterTimer);
        if (!newsletterDialog.hidden) setNewsletterDialog(false);
      } else if (Date.now() - started > 10000) {
        newsletterPopupFailed();
      }
    }, 150);
  });

  /* ==================================================================
     10. SALE POPUP
     Auto-detects assets/img/promotions/sale-banner.{avif,webp,png,jpg,...}.
     With no banner uploaded there is no sale: all sale content stays
     hidden. With a banner, it shows in the hero, the top bar and header link to
     it, and the popup opens only when a shopper asks for it.
  ================================================================== */
  const salePopup = document.getElementById("sale-popup");
  const salePopupPanel = salePopup?.querySelector(".sale-popup-panel");
  const salePopupImg = document.getElementById("sale-popup-img");
  const saleTriggers = document.querySelectorAll("[data-sale-trigger]");
  let saleReturnFocus = null;
  let salePopupOpenedAt = 0;
  let salePopupSource = "";

  function trackSaleEvent(eventName, params) {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", eventName, {
      event_category: "sale_promotion",
      promotion_name: "current_sale",
      promotion_creative: "sale-banner",
      ...params
    });
  }

  function openSalePopup(trigger, source) {
    if (!salePopup || !salePopup.hidden) return;
    saleReturnFocus = trigger;
    salePopupSource = source;
    salePopup.hidden = false;
    document.body.classList.add("dialog-open");
    salePopupOpenedAt = Date.now();
    trackSaleEvent("select_promotion", { creative_slot: source });
    requestAnimationFrame(() => salePopupPanel?.focus());
  }

  function closeSalePopup(method = "close_button") {
    if (!salePopup || salePopup.hidden) return;
    trackSaleEvent("close_promotion", {
      creative_slot: salePopupSource,
      close_method: method,
      engagement_time_msec: salePopupOpenedAt ? Date.now() - salePopupOpenedAt : 0
    });
    salePopup.hidden = true;
    document.body.classList.remove("dialog-open");
    const openerIsVisible = saleReturnFocus && !saleReturnFocus.hidden && saleReturnFocus.getClientRects().length > 0;
    const visibleSaleTrigger = Array.from(saleTriggers).find(trigger => !trigger.hidden && trigger.getClientRects().length > 0);
    (openerIsVisible ? saleReturnFocus : (visibleSaleTrigger || menuBtn))?.focus();
  }

  salePopup?.querySelectorAll("[data-sale-popup-close]").forEach(trigger => {
    trigger.addEventListener("click", () => closeSalePopup(trigger.classList.contains("site-dialog-backdrop") ? "backdrop" : "close_button"));
  });

  salePopup?.querySelector("[data-sale-location-link]")?.addEventListener("click", () => {
    trackSaleEvent("select_promotion", { creative_slot: "find_local_store" });
    closeSalePopup("find_local_store");
  });
  salePopup?.querySelector("[data-sale-facebook-link]")?.addEventListener("click", () => {
    trackSaleEvent("select_promotion", { creative_slot: "facebook" });
  });

  if (salePopup && salePopupImg && saleTriggers.length) {
    // The first match wins if several are uploaded. Upper-case endings are
    // included because cameras and phones often save files as .JPG.
    const exts = ["avif", "webp", "png", "jpg", "jpeg", "svg", "gif", "JPG", "PNG", "JPEG"];
    const saleAlt = "Current sale at Riff's Department Store. Visit your local store for details.";

    saleTriggers.forEach(trigger => {
      trigger.addEventListener("click", () => {
        const fromMobileMenu = mobileMenu?.contains(trigger) || false;
        if (fromMobileMenu) setMobileMenu(false);
        openSalePopup(fromMobileMenu ? menuBtn : trigger, trigger.dataset.saleTrigger);
      });
    });

    const showSale = src => {
      [salePopupImg, document.getElementById("hero-sale-img")].forEach(image => {
        if (!image) return;
        image.src = src;
        image.alt = saleAlt;
      });
      saleTriggers.forEach(trigger => { trigger.hidden = false; });
      document.querySelectorAll("[data-no-sale]").forEach(element => { element.hidden = true; });
      trackSaleEvent("view_promotion", { creative_slot: "homepage_hero" });
    };

    // Ask for every name at once without downloading anything. The version tag
    // shows a replaced banner right away, yet keeps an unchanged one cached.
    const findBanner = async ext => {
      const url = "/assets/img/promotions/sale-banner." + ext;
      try {
        const response = await fetch(url, { method: "HEAD", cache: "no-cache" });
        if (!response.ok || /^text\/html/.test(response.headers.get("content-type") || "")) return null;
        const version = response.headers.get("etag") || response.headers.get("last-modified") || "";
        return url + "?v=" + encodeURIComponent(version.replace(/^W\/|"/g, ""));
      } catch {
        return null;
      }
    };

    // A damaged file is skipped in favour of the next one.
    const tryBanner = ([src, ...others]) => {
      if (!src) return;
      const image = new Image();
      image.onload = () => showSale(src);
      image.onerror = () => tryBanner(others);
      image.src = src;
    };

    Promise.all(exts.map(findBanner)).then(found => tryBanner(found.filter(Boolean)));
  }

  document.addEventListener("keydown", event => {
    const activeDialog = newsletterDialog && !newsletterDialog.hidden
      ? newsletterDialog
      : (salePopup && !salePopup.hidden
        ? salePopup
        : (contactDialog && !contactDialog.hidden ? contactDialog : null));

    if (event.key === "Tab" && activeDialog) {
      const focusable = Array.from(activeDialog.querySelectorAll(
        "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
      )).filter(element => !element.hidden && element.getClientRects().length > 0);

      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!focusable.includes(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }

    if (event.key !== "Escape") return;
    if (newsletterDialog && !newsletterDialog.hidden) {
      setNewsletterDialog(false);
      newsletterBtn?.focus();
      return;
    }
    if (salePopup && !salePopup.hidden) {
      closeSalePopup("escape");
      return;
    }
    closeContactDialog();
  });

  /* ==================================================================
     11. ANALYTICS: STORE ACTIONS
     Counts the clicks that lead to a store visit (GA4 events).
  ================================================================== */
  document.addEventListener("click", event => {
    if (typeof window.gtag !== "function" || !(event.target instanceof Element)) return;
    const link = event.target.closest("a[href], #newsletter-signup");
    if (!link) return;

    const href = link.getAttribute("href") || "";
    const storeName = link.dataset.store;
    if (link.id === "newsletter-signup") {
      window.gtag("event", "newsletter_open");
    } else if (href.startsWith("tel:")) {
      window.gtag("event", "phone_click", { store_name: storeName || "Main office" });
    } else if (href.startsWith("mailto:")) {
      window.gtag("event", "email_click");
    } else if (storeName) {
      window.gtag("event", "get_directions", { store_name: storeName });
    }
  });

  /* ==================================================================
     12. SERVICE WORKER
  ================================================================== */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/service-worker.js").catch(() => {});
    });
  }
});
