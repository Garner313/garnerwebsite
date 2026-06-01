/*
=========================================================
GARNER BROADCASTING CONSULTANTS PVT. LTD.
MAIN APPLICATION SCRIPT
=========================================================
*/

document.addEventListener("DOMContentLoaded", () => {

    initializeWebsite();

});

/* =========================================================
   APP INITIALIZER
========================================================= */

function initializeWebsite() {

    buildNavigation();
    buildHero();
    buildAbout();
    buildCapabilities();
    buildReach();
    buildStatistics();
    buildPartners();
    buildCTA();
    buildFooter();

    initializeMobileMenu();
    initializeScrollReveal();
    initializeSmoothScrolling();
    initializeActiveNavigation();

}

/* =========================================================
   NAVIGATION
========================================================= */

function buildNavigation() {

    const nav = document.getElementById("nav");

    nav.innerHTML = SITE_CONTENT.navigation.map(item => `
        <a href="${item.link}">
            ${item.label}
        </a>
    `).join("");

}

/* =========================================================
   HERO
========================================================= */

function buildHero() {

    const hero = document.getElementById("heroContent");

    const buttons = SITE_CONTENT.hero.buttons.map(btn => `
        <a href="${btn.link}"
           class="btn ${btn.type === "primary"
                ? "btn-primary"
                : "btn-secondary"}">
            ${btn.label}
        </a>
    `).join("");

    hero.innerHTML = `
        <div class="reveal">
            <h1>${SITE_CONTENT.hero.title}</h1>

            <p>
                ${SITE_CONTENT.hero.subtitle}
            </p>

            <div class="hero-buttons">
                ${buttons}
            </div>
        </div>
    `;
}

/* =========================================================
   ABOUT
========================================================= */

function buildAbout() {

    const container =
        document.getElementById("aboutContent");

    const highlights =
        SITE_CONTENT.about.highlights.map(item => `
        <li>
            <i class="fas fa-circle-check"></i>
            ${item}
        </li>
    `).join("");

    container.innerHTML = `
        <div class="about-grid reveal">

            <div class="about-image">
                <img
                    src="${SITE_CONTENT.about.image}"
                    alt="${SITE_CONTENT.about.headline}"
                    loading="lazy">
            </div>

            <div class="about-content">

                <span class="section-label">
                    Who We Are
                </span>

                <h2>
                    ${SITE_CONTENT.about.headline}
                </h2>

                <p>
                    ${SITE_CONTENT.about.body}
                </p>

                <ul class="about-highlights">
                    ${highlights}
                </ul>

            </div>

        </div>
    `;
}

/* =========================================================
   CAPABILITIES
========================================================= */
function buildCapabilities() {

    const container =
        document.getElementById(
            "capabilitiesContainer"
        );

    container.innerHTML =
        SITE_CONTENT.capabilities
            .map((item, index) => {

                const reverse =
                    index % 2 !== 0
                        ? "reverse"
                        : "";

                return `
                <article
                    class="capability-panel ${reverse} reveal">

                    <div class="capability-image">

                        <img
                            src="${item.image}"
                            alt="${item.title}"
                            loading="lazy">

                    </div>

                    <div class="capability-content">

                        <h3>${item.title}</h3>

                        <p>
                            ${item.description}
                        </p>

                        ${
                            item.title === "YouTube & Social Media"
                                ? `
                                <a href="youtube.html"
                                   class="btn btn-primary capability-btn">
                                    Know More
                                </a>
                                `
                                : ""
                        }

                    </div>

                </article>
                `;
            })
            .join("");
}

/* =========================================================
   REACH
========================================================= */

function buildReach() {

    document.getElementById(
        "reachTitle"
    ).textContent =
        SITE_CONTENT.reach.title;

    document.getElementById(
        "reachDescription"
    ).textContent =
        SITE_CONTENT.reach.description;

    const grid =
        document.getElementById(
            "countryGrid"
        );

    grid.innerHTML =
        SITE_CONTENT.reach.countries
            .map(country => `
            <div class="country-card reveal">

                <h4>
                    ${country.name}
                </h4>


            </div>
        `)
            .join("");
}

/* =========================================================
   STATISTICS
========================================================= */

function buildStatistics() {

    const statsGrid =
        document.getElementById(
            "statsGrid"
        );

    statsGrid.innerHTML =
        SITE_CONTENT.statistics
            .map(stat => `
            <div class="stat-card reveal">

                <div class="stat-value">
                    ${stat.value}
                </div>

                <div class="stat-label">
                    ${stat.label}
                </div>

            </div>
        `)
            .join("");
}

/* =========================================================
   INDUSTRIES
========================================================= */



/* =========================================================
   PARTNERS
========================================================= */

function buildPartners() {

    const partners =
        document.getElementById(
            "partnersGrid"
        );

    partners.innerHTML =
        SITE_CONTENT.partners
           .map((item, index) => `
           <div
    class="partner-item reveal ${index === 6 ? 'featured-partner' : ''}">

                <img
                    src="${item.logo}"
                    alt="${item.name}"
                    loading="lazy">

            </div>
        `)
            .join("");
}

/* =========================================================
   INSIGHTS
========================================================= */

function buildInsights() {

    const insights =
        document.getElementById(
            "insightsGrid"
        );

    insights.innerHTML =
        SITE_CONTENT.insights
            .map(item => `
            <article
                class="insight-card reveal">

                <img
                    src="${item.image}"
                    alt="${item.title}"
                    loading="lazy">

                <div
                    class="insight-content">

                    <h3>
                        ${item.title}
                    </h3>

                    <p>
                        ${item.excerpt}
                    </p>

                </div>

            </article>
        `)
            .join("");
}

/* =========================================================
   CTA
========================================================= */

function buildCTA() {

    const cta =
        document.getElementById(
            "ctaContent"
        );

    cta.innerHTML = `
        <div class="reveal">

            <h2>
                ${SITE_CONTENT.cta.title}
            </h2>

            <p>
                ${SITE_CONTENT.cta.description}
            </p>

            <a href="${SITE_CONTENT.cta.button.link}"
               class="btn btn-primary">

                ${SITE_CONTENT.cta.button.label}

            </a>

        </div>
    `;
}

/* =========================================================
   CONTACT
========================================================= */

function buildContact() {

    const contact =
        document.getElementById(
            "contactInfo"
        );

    contact.classList.add(
        "contact-info"
    );

    contact.innerHTML = `
        <div class="reveal">

            <span class="section-label">
                Contact
            </span>

            <h2>
                ${SITE_CONTENT.contact.headline}
            </h2>

            <p>
                ${SITE_CONTENT.contact.supportingText}
            </p>

            <div class="contact-meta">

                <div>
                    <strong>Email</strong><br>
                    ${SITE_CONTENT.contact.email}
                </div>

                <div>
                    <strong>Phone</strong><br>
                    ${SITE_CONTENT.contact.phone}
                </div>

                <div>
                    <strong>Location</strong><br>
                    ${SITE_CONTENT.contact.address}
                </div>

            </div>

        </div>
    `;
}

/* =========================================================
   FOOTER
========================================================= */

function buildFooter() {

    const footer =
        document.getElementById(
            "footerContent"
        );

    const navigation =
        SITE_CONTENT.navigation
            .map(item => `
            <li>
                <a href="${item.link}">
                    ${item.label}
                </a>
            </li>
        `)
            .join("");

    const socials =
        SITE_CONTENT.social
            .map(item => `
            <a href="${item.url}"
               target="_blank"
               aria-label="${item.platform}">

                <i class="${item.icon}"></i>

            </a>
        `)
            .join("");

    footer.innerHTML = `
        <div class="footer-grid">

            <div>

                <h3>
                    ${SITE_CONTENT.footer.heading}
                </h3>

                <p>
                    ${SITE_CONTENT.footer.description}
                </p>

                <div class="footer-social">
                    ${socials}
                </div>

            </div>

            <div>

                <h4>
                    Company
                </h4>

                <ul>
                    ${navigation}
                </ul>

            </div>

            <div>

                <h4>
                    Contact
                </h4>

                <p>
                    ${SITE_CONTENT.contact.email}
                </p>

                <p>
                    ${SITE_CONTENT.contact.phone}
                </p>

            </div>

        </div>

        <div
            style="
                margin-top:3rem;
                padding-top:2rem;
                border-top:1px solid rgba(255,255,255,.08);
                color:#9ca3af;
            ">

            ${SITE_CONTENT.company.copyright}

        </div>
    `;
}

/* =========================================================
   MOBILE MENU
========================================================= */

function initializeMobileMenu() {

    const toggle =
        document.getElementById(
            "menuToggle"
        );

    const nav =
        document.getElementById(
            "nav"
        );

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {

    const isOpen =
        nav.classList.toggle("mobile-open");

    if (isOpen) {

        nav.style.display = "flex";

        nav.style.flexDirection =
            "column";

        nav.style.position =
            "absolute";

        nav.style.top = "90px";

        nav.style.left = "0";

        nav.style.width = "100%";

        nav.style.background =
            "#050505";

        nav.style.padding =
            "2rem";

        nav.style.borderTop =
            "1px solid rgba(255,255,255,.05)";

    } else {

        nav.style.display = "none";

    }

});
    }

/* =========================================================
   SCROLL REVEAL
========================================================= */

function initializeScrollReveal() {

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {
                            entry.target.classList.add(
                                "active"
                            );
                        }

                    }
                );

            },
            {
                threshold: 0.15
            }
        );

    document
        .querySelectorAll(".reveal")
        .forEach(item =>
            observer.observe(item)
        );
}

/* =========================================================
   SMOOTH SCROLL
========================================================= */

function initializeSmoothScrolling() {

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(anchor => {

            anchor.addEventListener(
                "click",
                function (e) {

                    const target =
                        document.querySelector(
                            this.getAttribute(
                                "href"
                            )
                        );

                    if (!target) return;

                    e.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }
            );

        });
}

/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

function initializeActiveNavigation() {

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const navLinks =
        document.querySelectorAll(
            ".nav a"
        );

    window.addEventListener(
        "scroll",
        () => {

            let current = "";

            sections.forEach(
                section => {

                    const top =
                        section.offsetTop - 150;

                    const height =
                        section.offsetHeight;

                    if (
                        pageYOffset >= top &&
                        pageYOffset <
                        top + height
                    ) {
                        current =
                            section.getAttribute(
                                "id"
                            );
                    }

                }
            );

            navLinks.forEach(
                link => {

                    link.classList.remove(
                        "active"
                    );

                    if (
                        link.getAttribute(
                            "href"
                        ) === `#${current}`
                    ) {

                        link.classList.add(
                            "active"
                        );

                    }
                }
            );

        }
    );
}

/*
=========================================================
END OF APPLICATION
=========================================================
*/