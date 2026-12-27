// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Top Scroll Progress Bar, Active Nav & Back-to-Top
const progressBar = document.getElementById('scroll-progress');
const backToTopBtn = document.getElementById('back-to-top');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

const handleScroll = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && docHeight > 0) {
    progressBar.style.width = `${Math.min((scrollTop / docHeight) * 100, 100)}%`;
  }

  if (backToTopBtn) {
    backToTopBtn.classList.toggle('visible', scrollTop > 450);
  }

  let current = 'hero';
  sections.forEach(sec => {
    if (scrollTop >= sec.offsetTop - 160) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
};

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Project Category Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.arch-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const cats = (card.dataset.category || '').split(' ');
      card.classList.toggle('hidden', filter !== 'all' && !cats.includes(filter));
    });
  });
});

// Interactive Case Study Modal
const caseStudies = {
  smartclinic: {
    tag: 'DJANGO & BACKEND · FYDP CAPSTONE',
    title: 'SmartClinic — Healthcare Queue & Appointment Portal',
    summary: 'Full-stack clinical appointment and queue management portal engineered to reduce patient wait times across patient, doctor, and admin workflows.',
    architecture: [
      'Backend APIs built with Python, Django, and Django REST Framework (DRF).',
      'Normalized PostgreSQL (Neon) relational schema managing patients, doctors, queue tokens, prescriptions, and billing.',
      'Multi-tier Role-Based Access Control (RBAC) with automated unit tests validating sessions and permissions.',
      'Containerized backend services with Docker for consistent deployment alongside React (Vite) frontend.'
    ],
    links: [{ label: 'GitHub Repository ↗', url: 'https://github.com/Ishtiak-Ahmed886/SmartClinicSystem' }]
  },
  minilms: {
    tag: 'DJANGO REST FRAMEWORK · DECOUPLED ARCHITECTURE',
    title: 'Mini LMS — Learning Management & Quiz Portal',
    summary: 'Decoupled Learning Management System with separate Django REST backend and React.js frontend repositories.',
    architecture: [
      'Course catalog management, student enrollment workflows, and lesson progress tracking.',
      'Automated quiz engine with instant score evaluation endpoints in Django REST Framework.',
      'Stateless JWT authentication powering role-specific instructor and student dashboards.'
    ],
    links: [
      { label: 'Backend Repo ↗', url: 'https://github.com/Ishtiak-Ahmed886/Management-System-Mini-LMS-Backend' },
      { label: 'Frontend Repo ↗', url: 'https://github.com/Ishtiak-Ahmed886/Management-System-Mini-LMS-Frontend' }
    ]
  },
  truedeed: {
    tag: 'AI & SYSTEMS · DIU LANDTECH HACKATHON (LA-72)',
    title: 'TrueDeed — AI Land Record Verification Platform',
    summary: 'Anti-fraud land record verification platform built for Bangladesh deed workflows.',
    architecture: [
      'Bangla Legal OCR digitization pipeline extracting ownership data from legacy physical deeds.',
      'Automated Farayez inheritance calculation engine and Baya deed lineage graph (DAG) traversal.',
      'Multi-factor TrueDeed Trust Score (0–100%) designed to prevent double-selling and title fraud.'
    ],
    links: [{ label: 'GitHub Repository ↗', url: 'https://github.com/Ishtiak-Ahmed886/TrueDeed' }]
  },
  boxdim: {
    tag: 'COMPUTER VISION · LOGISTICS TECH',
    title: 'Box-Dimensioning — Automated Parcel Measurement',
    summary: 'Smartphone-based 3D parcel dimensioning tool (L × W × H) eliminating manual package logging errors.',
    architecture: [
      'Fine-tuned YOLOv8 model for real-time parcel boundary detection.',
      'OpenCV camera calibration and 3D spatial reconstruction for bounding-box estimation.',
      'Responsive Progressive Web App (PWA) interface for logistics and e-commerce operations.'
    ],
    links: [{ label: 'GitHub Repository ↗', url: 'https://github.com/Ishtiak-Ahmed886/box-dimensioning.git' }]
  },
  ostadrepo: {
    tag: 'OSTAD VETTED DEVELOPER · BATCH 6',
    title: 'Python, Django & React Full-Stack Repository',
    summary: 'Official coursework and REST API modules completed during the Ostad live Full-Stack program.',
    architecture: [
      'Achieved 97.4% Quiz and 87.1% Assignment scores across Python, Django, DRF, React, and SQL modules.',
      'Covers ORM modeling, RESTful serializers, authentication, and frontend API integration.'
    ],
    links: [{ label: 'GitHub Repository ↗', url: 'https://github.com/Ishtiak-Ahmed886/Python-Ostad-' }]
  },
  emedsupport: {
    tag: 'HEALTHCARE WEB PLATFORM',
    title: 'E.MedSupport — Emergency Medical Assistance Portal',
    summary: 'Digital emergency medical support web platform streamlining urgent patient service requests.',
    architecture: [
      'Clean, responsive intake workflow built with JavaScript, HTML5, and CSS3.',
      'Focused on rapid navigation and accessibility during urgent healthcare inquiries.'
    ],
    links: [{ label: 'GitHub Repository ↗', url: 'https://github.com/Ishtiak-Ahmed886/E.MedSupport' }]
  }
};

const modal = document.getElementById('case-study-modal');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('.btn-case-study').forEach(btn => {
  btn.addEventListener('click', () => {
    const data = caseStudies[btn.dataset.project];
    if (!data || !modal || !modalContent) return;

    const bullets = data.architecture.map(item => `<li>${item}</li>`).join('');
    const linksHtml = data.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn-repo">${l.label}</a>`).join('');

    modalContent.innerHTML = `
      <div class="section-eyebrow">${data.tag}</div>
      <h3>${data.title}</h3>
      <p>${data.summary}</p>
      <div class="arch-block-label">ARCHITECTURE &amp; IMPLEMENTATION</div>
      <ul>${bullets}</ul>
      <div class="arch-actions">${linksHtml}</div>
    `;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
};

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Working Contact Form Handler with FormSubmit AJAX & Mailto fallback
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('contact-form-submit');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Send Message →';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending...';
    }

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://formsubmit.co/ajax/moonishtiak03@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        contactForm.reset();
        if (formSuccess) {
          formSuccess.hidden = false;
          formSuccess.textContent = '✅ Message sent successfully! I will get back to you shortly.';
          setTimeout(() => { formSuccess.hidden = true; }, 6000);
        }
      } else {
        throw new Error('Form submission failed');
      }
    } catch (err) {
      window.location.href = `mailto:moonishtiak03@gmail.com?subject=${encodeURIComponent(data.subject || 'Portfolio Contact')}&body=${encodeURIComponent(data.message || '')}%0A%0AFrom: ${encodeURIComponent(data.name || '')} (${encodeURIComponent(data.email || '')})`;
      if (formSuccess) {
        formSuccess.hidden = false;
        formSuccess.textContent = '✉️ Message prepared in your mail app. Click Send in your mail client!';
        setTimeout(() => { formSuccess.hidden = true; }, 6000);
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    }
  });
}
