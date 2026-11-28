/**
 * script.js — Portfolio Interactive Controller & Dynamic Renderer
 * Uses PORTFOLIO_CONSTANTS as single source of truth.
 */

// Initialize AOS (Animate on Scroll)
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 800,
    once: false,
  });
}

// Swiper 3D Coverflow for Certificates
var swiper;
function initSwiper() {
  if (typeof Swiper !== "undefined") {
    swiper = new Swiper(".swiper-container", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      },
      loop: true,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
  }
}

// Typewriter Effect
var TxtType = function (el, toRotate, period) {
  this.toRotate = toRotate;
  this.el = el;
  this.loopNum = 0;
  this.period = parseInt(period, 10) || 2000;
  this.txt = "";
  this.tick();
  this.isDeleting = false;
};

TxtType.prototype.tick = function () {
  var i = this.loopNum % this.toRotate.length;
  var fullTxt = this.toRotate[i];

  if (this.isDeleting) {
    this.txt = fullTxt.substring(0, this.txt.length - 1);
  } else {
    this.txt = fullTxt.substring(0, this.txt.length + 1);
  }

  this.el.innerHTML = '<span class="wrap">' + this.txt + "</span>";

  var that = this;
  var delta = 150 - Math.random() * 50;

  if (this.isDeleting) {
    delta /= 2;
  }

  if (!this.isDeleting && this.txt === fullTxt) {
    delta = this.period;
    this.isDeleting = true;
  } else if (this.isDeleting && this.txt === "") {
    this.isDeleting = false;
    this.loopNum++;
    delta = 500;
  }

  setTimeout(function () {
    that.tick();
  }, delta);
};

// Populate Data from PORTFOLIO_CONSTANTS
function populateFromConstants() {
  if (typeof PORTFOLIO_CONSTANTS === "undefined") {
    console.warn("PORTFOLIO_CONSTANTS not found. Falling back to default static HTML.");
    return;
  }

  const { about, skills, works, articles, experience, certificates, education, honors, contact } = PORTFOLIO_CONSTANTS;

  // 1. Hero / About
  const heroName = document.getElementById("hero-name");
  if (heroName && about.name) heroName.textContent = about.name;

  const heroResume = document.getElementById("hero-resume");
  if (heroResume && about.resumeUrl) heroResume.href = about.resumeUrl;

  const aboutBio = document.getElementById("about-bio");
  if (aboutBio && about.bio) aboutBio.innerHTML = about.bio;

  const aboutPhoto = document.getElementById("about-photo");
  if (aboutPhoto && about.photo) aboutPhoto.src = about.photo;

  // 2. Typewriter roles in Hero
  const heroTyped = document.getElementById("hero-typed");
  if (heroTyped && about.typingRoles && about.typingRoles.length) {
    heroTyped.setAttribute("data-rotate", JSON.stringify(about.typingRoles));
  }

  // 3. Render Skills
  const skillsContainer = document.getElementById("skills-container");
  if (skillsContainer && skills && skills.length) {
    const aosAnimations = ["flip-left", "flip-right", "flip-up", "flip-down", "fade-right", "fade-left"];
    skillsContainer.innerHTML = skills.map((skill, index) => {
      const anim = aosAnimations[index % aosAnimations.length];
      return `
        <div class="box" data-aos="${anim}" data-aos-offset="200" data-aos-duration="900">
          <div class="content">
            <img src="${skill.icon}" alt="${skill.title}" />
            <h2>${skill.title}</h2>
            <h2>${skill.stars}</h2>
            <p class="description">${skill.description}</p>
          </div>
        </div>
      `;
    }).join("");
  }

  // 4. Render Works / Projects with Iframe modal triggers
  const workContainer = document.getElementById("work-container");
  if (workContainer && works && works.length) {
    workContainer.innerHTML = works.map((item) => {
      if (item.isInteractive) {
        return `
          <div class="box interactive-box" onclick="openProjectModal('${item.demoUrl}', '${item.title.replace(/'/g, "\\'")}')">
            <div class="work-thumb-wrap">
              <img src="${item.image}" alt="${item.title}" class="projectImg" />
              <span class="demo-badge"><i class="fa fa-play-circle"></i> ${item.badge || 'Live Interactive Demo'}</span>
            </div>
            <div class="overlay">
              <h2>${item.title}</h2>
              <p class="work-desc">${item.description || ''}</p>
              <span class="launch-prompt">Launch Interactive Sandbox &rarr;</span>
            </div>
          </div>
        `;
      } else {
        return `
          <div class="box">
            <a href="${item.link}" target="_blank" rel="noopener noreferrer">
              <div class="work-thumb-wrap">
                <img src="${item.image}" alt="${item.title}" class="projectImg" />
                <span class="demo-badge"><i class="fa fa-external-link"></i> ${item.badge || 'View Project'}</span>
              </div>
            </a>
            <div class="overlay">
              <h2>${item.title}</h2>
              <p class="work-desc">${item.description || ''}</p>
              <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="launch-prompt">View Repository &rarr;</a>
            </div>
          </div>
        `;
      }
    }).join("");
  }

  // 5. Render Work Experience Timeline
  const experienceContainer = document.getElementById("experience-container");
  if (experienceContainer && experience && experience.length) {
    const boxesHtml = experience.map((exp) => {
      const techBadges = (exp.techStack || [])
        .map((t) => `<span class="exp-tech-chip">${t}</span>`)
        .join("");

      const metricsBadges = (exp.metrics || [])
        .map((m) => `<span class="exp-metric-badge"><i class="fa fa-chart-line"></i> ${m}</span>`)
        .join("");

      const projectCallout = exp.keyProject
        ? `<div class="exp-key-project">
             <i class="fa fa-folder-open"></i> <strong>Key Project:</strong>
             <a href="${exp.keyProject.link}">${exp.keyProject.name} &rarr;</a>
           </div>`
        : "";

      return `
        <div class="box">
          <div class="box-logo-wrapper">
            <img class="image" src="${exp.image}" alt="${exp.company} Logo">
          </div>
          <div class="inline">
            <div class="company-header-row">
              <h1 class="heading">${exp.company}</h1>
              <span class="exp-tenure-badge">${exp.duration}</span>
            </div>
            <h2 class="role-title">${exp.role}</h2>
            ${exp.location ? `<h4 class="location-tag"><i class="fa fa-map-marker-alt"></i> ${exp.location}</h4>` : ""}
          </div>

          ${metricsBadges ? `<div class="exp-metrics-strip">${metricsBadges}</div>` : ""}

          <div class="description">
            ${exp.description}
          </div>

          ${projectCallout}

          ${techBadges ? `<div class="exp-tech-stack-row">${techBadges}</div>` : ""}
        </div>
      `;
    }).join("");

    experienceContainer.innerHTML = `
      <div class="divider">
        <div class="time-traveller"><i class="fas fa-plane"></i></div>
      </div>
      ${boxesHtml}
    `;
  }

  // 6. Render Technical Articles (Medium Publications)
  const articlesContainer = document.getElementById("articles-container");
  if (articlesContainer && articles && articles.length) {
    articlesContainer.innerHTML = articles.map((art) => `
      <div class="article-card" data-aos="fade-up" data-aos-offset="150" data-aos-duration="800">
        <div class="article-card-header">
          <span class="article-icon"><i class="fa ${art.icon || 'fa-bookmark'}"></i></span>
          <span class="article-date">${art.date}</span>
        </div>
        <h3 class="article-title">${art.title}</h3>
        <p class="article-subtitle">${art.subtitle}</p>
        <div class="article-tags">
          ${(art.tags || []).map(t => `<span class="article-tag">${t}</span>`).join("")}
        </div>
        <a href="${art.url}" target="_blank" rel="noopener noreferrer" class="article-link">
          Read Article on Medium <i class="fa fa-external-link" aria-hidden="true"></i>
        </a>
      </div>
    `).join("");
  }

  // 6. Render Certificates
  const certWrapper = document.getElementById("certificates-wrapper");
  if (certWrapper && certificates && certificates.length) {
    certWrapper.innerHTML = certificates.map((cert) => `
      <div class="swiper-slide">
        <img src="${cert.image}" alt="${cert.title}">
        <h1>${cert.title}</h1>
        <p>${cert.sub}</p>
      </div>
    `).join("");
    if (swiper && swiper.update) {
      swiper.update();
    }
  }

  // 7. Render Education & Honors
  const eduContainer = document.getElementById("education-container");
  if (eduContainer && education && education.length) {
    let eduHtml = education.map((edu) => `
      <div class="box" data-aos="flip-left" data-aos-offset="200" data-aos-duration="900">
        <div class="upper">${edu.degree}</div>
        <div class="lower">
          <h2>${edu.institute}</h2>
          <h4>&nbsp;&nbsp;|&nbsp;&nbsp;${edu.duration}</h4>
        </div>
      </div>
    `).join("");

    if (honors && honors.length) {
      eduHtml += honors.map((honor) => `
        <div class="box" data-aos="flip-right" data-aos-offset="200" data-aos-duration="900">
          <div class="upper">${honor.title}</div>
          <div class="lower">
            <h2>${honor.organization}</h2>
            <h4>&nbsp;&nbsp;|&nbsp;&nbsp;${honor.details}</h4>
          </div>
        </div>
      `).join("");
    }

    eduContainer.innerHTML = eduHtml;
  }

  // 8. Contact Details
  if (contact) {
    const contactAddress = document.getElementById("contact-address");
    if (contactAddress && contact.address) contactAddress.innerHTML = contact.address;

    const contactEmail = document.getElementById("contact-email");
    if (contactEmail && contact.email) contactEmail.textContent = contact.email;

    const contactPhone = document.getElementById("contact-phone");
    if (contactPhone && contact.phone) contactPhone.textContent = contact.phone;
  }
}

// Interactive Project Demo Modal Functions
function openProjectModal(demoUrl, title) {
  const modal = document.getElementById("project-modal");
  const iframe = document.getElementById("project-iframe");
  const modalTitle = document.getElementById("modal-title");
  const externalLink = document.getElementById("modal-external-link");

  if (!modal || !iframe) return;

  modalTitle.textContent = title || "Live Interactive Project Demo";
  iframe.src = demoUrl;
  if (externalLink) externalLink.href = demoUrl;

  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent background scrolling
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  const iframe = document.getElementById("project-iframe");

  if (!modal) return;

  modal.classList.remove("active");
  if (iframe) iframe.src = "about:blank"; // Stop iframe execution
  document.body.style.overflow = ""; // Restore background scrolling
}

// Close modal on Escape key press
window.addEventListener("keydown", function (e) {
  if (e.key === "Escape" || e.keyCode === 27) {
    closeProjectModal();
  }
});

// Contact Form Handler with validation
function handleContactSubmit(event) {
  if (event) event.preventDefault();

  const nameInput = document.querySelector(".contact-form .name");
  const emailInput = document.querySelector(".contact-form .email");
  const messageInput = document.querySelector(".contact-form .message");

  const name = nameInput ? nameInput.value.trim() : "";
  const email = emailInput ? emailInput.value.trim() : "";
  const message = messageInput ? messageInput.value.trim() : "";

  if (!name || !email || !message) {
    alert("Please fill in your name, email, and message.");
    return;
  }

  const recipient = (typeof PORTFOLIO_CONSTANTS !== "undefined" && PORTFOLIO_CONSTANTS.contact && PORTFOLIO_CONSTANTS.contact.email)
    ? PORTFOLIO_CONSTANTS.contact.email
    : "maliksakshi248@gmail.com";

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${message}`);
  const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;

  window.location.href = mailtoLink;
}

// Navigation & Scroll Event Handlers
document.addEventListener("DOMContentLoaded", function () {
  populateFromConstants();
  initSwiper();

  // Typewriter effect initialization
  const elements = document.getElementsByClassName("txt-rotate");
  for (var i = 0; i < elements.length; i++) {
    const toRotate = elements[i].getAttribute("data-rotate");
    const period = elements[i].getAttribute("data-period");
    if (toRotate) {
      try {
        new TxtType(elements[i], JSON.parse(toRotate), period);
      } catch (err) {
        console.error("TxtType parsing error:", err);
      }
    }
  }

  // Refresh AOS after DOM population
  if (typeof AOS !== "undefined") {
    AOS.refresh();
  }
});

// Mobile menu toggle
var menu = document.querySelector(".menu");
var bg = document.querySelector(".bg");
if (menu && bg) {
  menu.addEventListener("click", function () {
    bg.classList.toggle("active");
    menu.classList.toggle("active");
  });
}

// Sticky nav and scroll-to-top button
var nav = document.querySelector(".nav");
window.addEventListener("scroll", function () {
  if (nav) {
    nav.classList.toggle("sticky", window.scrollY > 0);
  }
  var scroll = document.querySelector(".sec1 .fa");
  if (scroll) {
    scroll.classList.toggle("active", window.scrollY > 500);
  }
});

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

function toggleaction() {
  var action = document.querySelector(".action");
  if (action) {
    action.classList.toggle("active");
  }
}
