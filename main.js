const mainScript = document.querySelector('script[src$="main.js"]');
const siteHeader = document.querySelector('.site-header');

if (mainScript && siteHeader) {
  const siteRoot = new URL('.', mainScript.src);
  const siteUrl = (path) => new URL(path, siteRoot).href;

  siteHeader.innerHTML = `
    <div class="wrap nav">
      <a class="brand" href="${siteUrl('index.html')}">
        <img src="${siteUrl('assets/imperial_beach_community_clinic_logo.svg')}" alt="Imperial Beach Community Clinic" />
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu">
        <span></span>
        <span></span>
        <span></span>
        <span class="sr-only">Toggle navigation</span>
      </button>
      <div class="nav-menu" id="nav-menu">
        <div class="nav-dropdown">
          <a class="nav-dropdown__trigger" href="${siteUrl('services/index.html')}">Health Services</a>
          <div class="nav-dropdown__menu">
            <a href="${siteUrl('services/covid-19-testing-and-treatment.html')}">COVID-19 Testing and Treatment</a>
            <a href="${siteUrl('services/adult-and-family-medicine.html')}">Adult &amp; Family Medicine</a>
            <a href="${siteUrl('services/dental-services.html')}">Dental Services</a>
            <a href="${siteUrl('services/pediatric-care.html')}">Pediatric Care</a>
            <a href="${siteUrl('services/prenatal-care.html')}">Prenatal Care</a>
            <a href="${siteUrl('services/gynecology-and-family-planning.html')}">Gynecology &amp; Family Planning</a>
            <a href="${siteUrl('services/behavioral-health.html')}">Behavioral Health</a>
            <a href="${siteUrl('services/nutrition.html')}">Nutrition</a>
            <a href="${siteUrl('services/medication-assisted-treatment-mat-program.html')}">Medication Assisted Treatment (MAT) Program</a>
            <a href="${siteUrl('services/chiropractic.html')}">Chiropractic</a>
            <a href="${siteUrl('services/other-services.html')}">Other Services</a>
          </div>
        </div>
        <a href="${siteUrl('services/providers.html')}">Providers</a>
        <a href="${siteUrl('index.html#why-choose-us')}">Why Choose Us</a>
        <a href="${siteUrl('index.html#locations')}">Locations</a>
        <a href="${siteUrl('appointments-and-registration.html')}">Appointments</a>
        <a href="${siteUrl('index.html#contact')}">Contact</a>
        <div class="nav-actions">
          <div class="nav-dropdown nav-dropdown--portal">
            <a class="nav-cta nav-dropdown__trigger nav-dropdown__trigger--portal" href="https://mycw222.ecwcloud.com/portal26720/jsp/100mp/login_otp.jsp">Patient Portal</a>
            <div class="nav-dropdown__menu nav-dropdown__menu--portal">
              <a href="https://mycw222.ecwcloud.com/portal26720/jsp/100mp/login_otp.jsp">Login</a>
              <a href="https://mycw222.ecwcloud.com/portal26720/jsp/jspnew/selfWebEnable_new.jsp">Register</a>
            </div>
          </div>
          <a class="nav-cta nav-cta--secondary" href="https://www.healowpay.com/HealowPay/jsp/healow/login.jsp">Pay My Bill</a>
        </div>
      </div>
    </div>
  `;
}

const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const locationMap = document.querySelector('#locations .map-card iframe');
const locationMapLink = document.querySelector('#location-map-link');
const locationCards = document.querySelectorAll('#locations .location-cards article[data-map-query]');

if (locationMap && locationMapLink && locationCards.length) {
  const selectLocation = (selectedCard) => {
    const query = selectedCard.dataset.mapQuery;
    const name = selectedCard.dataset.locationName;
    const encodedQuery = encodeURIComponent(query);

    locationMap.src = `https://www.google.com/maps?q=${encodedQuery}&z=15&output=embed`;
    locationMap.title = `${name} map`;
    locationMapLink.href = `https://www.google.com/maps?q=${encodedQuery}`;

    locationCards.forEach((card) => {
      const isSelected = card === selectedCard;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
    });
  };

  locationCards.forEach((card) => {
    card.addEventListener('click', () => selectLocation(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectLocation(card);
      }
    });
  });
}

const footer = document.querySelector('.footer');

if (mainScript && !window.location.hash) {
  const loaderLogoUrl = new URL('assets/imperial_beach_community_clinic_logo.svg', new URL('.', mainScript.src)).href;
  const pageLoader = document.createElement('div');

  pageLoader.className = 'page-loader';
  pageLoader.setAttribute('aria-hidden', 'true');
  pageLoader.innerHTML = `<img src="${loaderLogoUrl}" alt="" />`;
  document.body.append(pageLoader);

  let loaderIsHiding = false;
  const hidePageLoader = () => {
    if (loaderIsHiding) return;
    loaderIsHiding = true;
    window.requestAnimationFrame(() => {
      pageLoader.classList.add('is-hidden');
      pageLoader.addEventListener('transitionend', () => pageLoader.remove(), { once: true });
      window.setTimeout(() => pageLoader.remove(), 900);
    });
  };

  if (document.readyState === 'complete') {
    hidePageLoader();
  } else {
    window.addEventListener('load', hidePageLoader, { once: true });
  }

  window.setTimeout(hidePageLoader, 6000);
}

if (footer && mainScript) {
  const siteRoot = new URL('.', mainScript.src);
  const siteUrl = (path) => new URL(path, siteRoot).href;

  footer.id = 'contact';
  footer.innerHTML = `
    <div class="wrap footer__grid">
      <div>
        <img class="footer__logo" src="${siteUrl('assets/imperial_beach_community_clinic_logo.svg')}" alt="Imperial Beach Community Clinic" />
        <div class="footer__badges">
          <img class="footer__badge-image footer__badge-image--ftca" src="${siteUrl('assets/Images/FTCA_badge_web-300x250.jpeg')}" alt="FTCA badge" />
          <img class="footer__badge-image footer__badge-image--ncqa" src="${siteUrl('assets/Images/NCQA-Logo.webp')}" alt="NCQA logo" />
        </div>
      </div>
      <div class="footer__contact">
        <h3>Contact</h3>
        <div class="footer__contact-item">
          <p>Appointments and General Information:</p>
          <a href="tel:16194293733">(619) 429-3733</a>
        </div>
        <div class="footer__contact-item">
          <p>Email:</p>
          <a href="mailto:info@ibclinic.org">info@ibclinic.org</a>
        </div>
        <p class="footer__walk-in">Walk-in appointments are available at both clinic locations from 8:00 AM to 5:00 PM.</p>
      </div>
      <div>
        <h3>Links</h3>
        <a href="${siteUrl('appointments-and-registration.html')}">Appointments</a>
        <a href="${siteUrl('index.html#articles')}">Articles</a>
        <a href="${siteUrl('about/patient-centered-medical-home.html')}">Patient-Centered Medical Home</a>
        <a href="${siteUrl('careers.html')}">Careers</a>
        <a href="${siteUrl('services/adult-and-family-medicine.html')}">Adult and Family Medicine</a>
        <a href="${siteUrl('services/dental-services.html')}">Dental Services</a>
        <a href="${siteUrl('services/pediatric-care.html')}">Pediatric Care</a>
        <a href="${siteUrl('services/prenatal-care.html')}">Prenatal Care</a>
        <a href="${siteUrl('services/gynecology-and-family-planning.html')}">Gynecology and Family Planning</a>
        <a href="${siteUrl('services/behavioral-health.html')}">Behavioral Health</a>
        <a href="${siteUrl('services/nutrition.html')}">Nutrition</a>
        <a href="${siteUrl('services/medication-assisted-treatment-mat-program.html')}">Medication Assisted Treatment Program</a>
        <a href="${siteUrl('services/chiropractic.html')}">Chiropractic</a>
        <a href="${siteUrl('services/other-services.html')}">Other Services</a>
      </div>
      <div>
        <h3>Locations</h3>
        <a href="https://www.google.com/maps?q=949+Palm+Avenue+Imperial+Beach+CA+91932" target="_blank" rel="noreferrer">949 Palm Avenue, Imperial Beach, CA 91932</a>
        <a href="https://www.google.com/maps?q=1016+Outer+Road+San+Diego+CA+92154" target="_blank" rel="noreferrer">1016 Outer Road, San Diego, CA 92154</a>
        <a href="https://www.google.com/maps?q=2232+Verus+Street+Suite+I+San+Diego+CA+92154" target="_blank" rel="noreferrer">2232 Verus Street, Suite I, San Diego, CA 92154</a>
      </div>
    </div>
    <div class="wrap footer__bottom">
      <a href="${siteUrl('privacy-policy.html')}">Privacy Policy</a>
      <button class="footer__text-button" type="button" data-cookie-settings>Cookie Preferences</button>
      <a href="https://www.paypal.com" target="_blank" rel="noreferrer">Donations</a>
      <p>© 2026 Imperial Beach Community Clinic. All rights reserved.</p>
    </div>
  `;
}

if (mainScript) {
  const cookiePreferenceKey = 'ibcc-cookie-preference';
  const privacyPolicyUrl = new URL('privacy-policy.html', new URL('.', mainScript.src)).href;
  const cookieNotice = document.createElement('div');

  cookieNotice.className = 'cookie-notice';
  cookieNotice.setAttribute('role', 'dialog');
  cookieNotice.setAttribute('aria-label', 'Cookie preferences');
  cookieNotice.setAttribute('aria-modal', 'false');
  cookieNotice.hidden = true;
  cookieNotice.innerHTML = `
    <div class="cookie-notice__content">
      <div>
        <h2>Cookie Preferences</h2>
        <p>We use essential browser storage to remember your preferences. Third-party services may use cookies when you interact with embedded content. Read our <a href="${privacyPolicyUrl}">Privacy Policy</a>.</p>
      </div>
      <div class="cookie-notice__actions">
        <button class="cookie-button cookie-button--secondary" type="button" data-cookie-choice="declined">Decline</button>
        <button class="cookie-button" type="button" data-cookie-choice="accepted">Accept</button>
      </div>
    </div>
  `;
  document.body.append(cookieNotice);

  const getCookiePreference = () => {
    try {
      return window.localStorage.getItem(cookiePreferenceKey);
    } catch {
      return null;
    }
  };

  const saveCookiePreference = (choice) => {
    try {
      window.localStorage.setItem(cookiePreferenceKey, choice);
    } catch {
      // The notice can still close when browser storage is unavailable.
    }
    cookieNotice.hidden = true;
  };

  cookieNotice.querySelectorAll('[data-cookie-choice]').forEach((button) => {
    button.addEventListener('click', () => saveCookiePreference(button.dataset.cookieChoice));
  });

  document.querySelectorAll('[data-cookie-settings]').forEach((button) => {
    button.addEventListener('click', () => {
      cookieNotice.hidden = false;
      cookieNotice.querySelector('[data-cookie-choice]').focus();
    });
  });

  if (!getCookiePreference()) {
    cookieNotice.hidden = false;
  }
}
