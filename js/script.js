"use strict";

(() => {
const SELECTORS = {
    header: "#header",
    navToggle: ".nav-toggle",
    navMenu: "#nav-menu",
    navLinks: ".nav-link",
    themeToggle: ".theme-toggle",
    scrollProgress: ".scroll-progress",
    counters: ".counter",
    skillCards: ".skill-card",
    backToTop: ".back-to-top",
    contactForm: "#contact-form"
};

function initNavbar() {
    const header = document.querySelector(SELECTORS.header);
    const navToggle = document.querySelector(SELECTORS.navToggle);
    const navMenu = document.querySelector(SELECTORS.navMenu);
    const navLinks = document.querySelectorAll(SELECTORS.navLinks);
    const sections = document.querySelectorAll("main section[id]");

    const updateHeader = () => {
        header.classList.toggle("scrolled", window.scrollY > 24);
    };

    const closeMenu = () => {
        navToggle.classList.remove("active");
        navMenu.classList.remove("show");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Mở menu");
    };

    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("show");
        navToggle.classList.toggle("active", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${entry.target.id}`;
                link.classList.toggle("active", isActive);
            });
        });
    }, {
        rootMargin: "-45% 0px -50% 0px",
        threshold: 0.01
    });

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
}

function initTyping() {
    const typedTarget = document.querySelector(".typed-text");

    if (!typedTarget) {
        return;
    }

    const roles = ["Front-end Developer", "Java Developer", "AI Enthusiast"];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typedTarget.textContent = roles[0];
        return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
        const currentRole = roles[roleIndex];
        typedTarget.textContent = currentRole.slice(0, charIndex);

        if (!isDeleting && charIndex < currentRole.length) {
            charIndex += 1;
            window.setTimeout(type, 58);
            return;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            window.setTimeout(type, 1500);
            return;
        }

        if (isDeleting && charIndex > 0) {
            charIndex -= 1;
            window.setTimeout(type, 34);
            return;
        }

        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(type, 260);
    };

    type();
}

function initDarkMode() {
    const themeToggle = document.querySelector(SELECTORS.themeToggle);
    const icon = themeToggle.querySelector("i");
    const storedTheme = localStorage.getItem("portfolio-theme");

    if (storedTheme === "light") {
        document.body.classList.add("light-theme");
        icon.className = "fa-solid fa-sun";
    }

    themeToggle.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("light-theme");
        icon.className = isLight ? "fa-solid fa-sun" : "fa-solid fa-moon";
        localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    });
}

function initScrollProgress() {
    const progress = document.querySelector(SELECTORS.scrollProgress);

    const updateProgress = () => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progressWidth = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
        progress.style.width = `${progressWidth}%`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
}

function initCounter() {
    const counters = document.querySelectorAll(SELECTORS.counters);

    const animateCounter = (counter) => {
        const target = Number(counter.dataset.target);
        const duration = 1200;
        const start = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const value = Math.floor(progress * target);
            counter.textContent = value.toLocaleString("vi-VN");

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target.toLocaleString("vi-VN");
            }
        };

        requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver((entries, instance) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                instance.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.55
    });

    counters.forEach((counter) => observer.observe(counter));
}

function initSkillProgress() {
    const skillCards = document.querySelectorAll(SELECTORS.skillCards);

    const observer = new IntersectionObserver((entries, instance) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            const progressBar = entry.target.querySelector(".progress span");
            progressBar.style.width = `${entry.target.dataset.skill}%`;
            instance.unobserve(entry.target);
        });
    }, {
        threshold: 0.35
    });

    skillCards.forEach((card) => observer.observe(card));
}

function initScrollAnimation() {
    document.querySelectorAll("[data-aos]").forEach((element) => {
        element.removeAttribute("data-aos");
        element.removeAttribute("data-aos-delay");
        element.removeAttribute("data-aos-duration");
        element.removeAttribute("data-aos-offset");
    });
}

function initHeroSplitText() {
    const title = document.querySelector(".hero-title");

    if (!title || title.dataset.splitReady === "true") {
        return;
    }

    const text = title.textContent.trim();
    title.dataset.splitReady = "true";
    title.setAttribute("aria-label", text);
    title.textContent = "";

    let charIndex = 0;

    text.split(/\s+/).forEach((word, wordIndex) => {
        if (wordIndex > 0) {
            title.appendChild(document.createTextNode(" "));
        }

        const wordElement = document.createElement("span");
        wordElement.className = "hero-word";
        wordElement.setAttribute("aria-hidden", "true");

        Array.from(word).forEach((character) => {
            const char = document.createElement("span");
            char.className = "hero-char";
            char.style.setProperty("--char-index", charIndex);
            char.textContent = character;
            wordElement.appendChild(char);
            charIndex += 1;
        });

        title.appendChild(wordElement);
    });
}

function initMotionDesignSystem() {
    const sections = document.querySelectorAll("main section[id]");

    if (!sections.length) {
        return;
    }

    sections.forEach((section, index) => {
        section.classList.add("motion-section");
        section.style.setProperty("--section-index", index);
    });

    document.body.classList.add("motion-ready");

    const revealSection = (section) => {
        if (!section || section.classList.contains("is-visible")) {
            return;
        }

        section.classList.add("is-visible");
        window.setTimeout(() => {
            section.classList.add("motion-settled");
        }, 1400);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                revealSection(entry.target);
            }
        });
    }, {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.06
    });

    sections.forEach((section) => {
        observer.observe(section);
    });

    revealSection(document.querySelector("#hero"));
}

function initTechStackMagneticMotion() {
    const cards = document.querySelectorAll("#tech-stack .tech-card");

    if (!cards.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    cards.forEach((card) => {
        card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;
            card.style.setProperty("--magnet-x", `${x * 0.08}px`);
            card.style.setProperty("--magnet-y", `${y * 0.08}px`);
        });

        card.addEventListener("pointerleave", () => {
            card.style.setProperty("--magnet-x", "0px");
            card.style.setProperty("--magnet-y", "0px");
        });
    });
}

function initBackToTop() {
    const backToTop = document.querySelector(SELECTORS.backToTop);

    const updateButton = () => {
        backToTop.classList.toggle("show", window.scrollY > 520);
    };

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    window.addEventListener("scroll", updateButton, { passive: true });
    updateButton();
}

function setFieldError(field, message) {
    const group = field.closest(".form-group");
    const error = group.querySelector(".form-error");
    group.classList.toggle("has-error", Boolean(message));
    error.textContent = message;
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function initContactFormValidation() {
    const form = document.querySelector(SELECTORS.contactForm);
    const status = form.querySelector(".form-status");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.elements.name;
        const email = form.elements.email;
        const subject = form.elements.subject;
        const message = form.elements.message;
        let isValid = true;

        if (name.value.trim().length === 0) {
            setFieldError(name, "Vui lòng nhập họ tên.");
            isValid = false;
        } else {
            setFieldError(name, "");
        }

        if (!validateEmail(email.value.trim())) {
            setFieldError(email, "Email chưa đúng định dạng.");
            isValid = false;
        } else {
            setFieldError(email, "");
        }

        if (subject.value.trim().length === 0) {
            setFieldError(subject, "Vui lòng nhập chủ đề.");
            isValid = false;
        } else {
            setFieldError(subject, "");
        }

        if (message.value.trim().length < 10) {
            setFieldError(message, "Tin nhắn cần ít nhất 10 ký tự.");
            isValid = false;
        } else {
            setFieldError(message, "");
        }

        if (!isValid) {
            status.textContent = "Vui lòng kiểm tra lại thông tin trước khi gửi.";
            status.classList.remove("success");
            return;
        }

        status.textContent = "Tin nhắn đã được kiểm tra hợp lệ. Bạn có thể gửi email trực tiếp cho Minh qua thông tin bên trái.";
        status.classList.add("success");
        form.classList.add("is-sent");
        window.setTimeout(() => {
            form.classList.remove("is-sent");
        }, 1800);
        form.reset();
    });
}

function initTechOrbInteraction() {
    const orbStage = document.querySelector("[data-orb-stage]");

    if (!orbStage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    let frameId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const render = () => {
        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;

        orbStage.style.setProperty("--orb-tilt-x", `${currentY * -4}deg`);
        orbStage.style.setProperty("--orb-tilt-y", `${currentX * 5}deg`);
        orbStage.style.setProperty("--orb-shift-x", `${currentX * 10}px`);
        orbStage.style.setProperty("--orb-shift-y", `${currentY * 10}px`);
        orbStage.style.setProperty("--orb-glow-x", `${50 + currentX * 18}%`);
        orbStage.style.setProperty("--orb-glow-y", `${50 + currentY * 18}%`);

        if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
            frameId = requestAnimationFrame(render);
        } else {
            frameId = 0;
        }
    };

    const startRender = () => {
        if (!frameId) {
            frameId = requestAnimationFrame(render);
        }
    };

    orbStage.addEventListener("pointermove", (event) => {
        const rect = orbStage.getBoundingClientRect();
        targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        startRender();
    });

    orbStage.addEventListener("pointerleave", () => {
        targetX = 0;
        targetY = 0;
        startRender();
    });
}

function initFutureInterfaceInteractions() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const root = document.documentElement;
    const tiltItems = document.querySelectorAll(".project-card, .service-card, .skill-card, .tech-card, .stat-card, .contact-item, .btn");
    let pointerFrame = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    const updatePointer = () => {
        root.style.setProperty("--mouse-x", `${pointerX}px`);
        root.style.setProperty("--mouse-y", `${pointerY}px`);
        pointerFrame = 0;
    };

    window.addEventListener("pointermove", (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;

        if (!pointerFrame) {
            pointerFrame = requestAnimationFrame(updatePointer);
        }
    }, { passive: true });

    tiltItems.forEach((item) => {
        item.addEventListener("pointermove", (event) => {
            const rect = item.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            item.style.setProperty("--tilt-x", `${y * -4}deg`);
            item.style.setProperty("--tilt-y", `${x * 5}deg`);
        });

        item.addEventListener("pointerleave", () => {
            item.style.setProperty("--tilt-x", "0deg");
            item.style.setProperty("--tilt-y", "0deg");
        });
    });
}

function initApp() {
    initHeroSplitText();
    initScrollAnimation();
    initMotionDesignSystem();
    initNavbar();
    initTyping();
    initDarkMode();
    initScrollProgress();
    initCounter();
    initSkillProgress();
    initBackToTop();
    initContactFormValidation();
    initTechOrbInteraction();
    initTechStackMagneticMotion();
    initFutureInterfaceInteractions();
}

document.addEventListener("DOMContentLoaded", initApp);
})();
