
/* =========================================================
   ANUP KUMAR JANA
   Academic & Research Portfolio
   Main JavaScript
========================================================= */

'use strict';

document.documentElement.classList.add('js');


/* =========================================================
   01. RESPONSIVE MOBILE NAVIGATION
========================================================= */

const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');

function closeMenu() {

    if (nav) {
        nav.classList.remove('open');
    }

    if (menu) {
        menu.setAttribute('aria-expanded', 'false');
    }

}

if (menu && nav) {

    menu.addEventListener('click', function () {

        const isOpen = nav.classList.toggle('open');

        menu.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

    });

    nav.querySelectorAll('a').forEach(function (link) {

        link.addEventListener('click', closeMenu);

    });

}


/* Close Menu Using Escape Key */

document.addEventListener('keydown', function (event) {

    if (event.key === 'Escape') {

        closeMenu();

    }

});


/* Close Menu When Clicking Outside */

document.addEventListener('click', function (event) {

    if (
        menu &&
        nav &&
        !menu.contains(event.target) &&
        !nav.contains(event.target)
    ) {

        closeMenu();

    }

});


/* Reset Mobile Menu on Desktop */

window.addEventListener('resize', function () {

    if (window.innerWidth > 800) {

        closeMenu();

    }

});


/* =========================================================
   02. AUTOMATIC COPYRIGHT YEAR
========================================================= */

const year = document.querySelector('#year');

if (year) {

    year.textContent = new Date().getFullYear();

}


/* =========================================================
   03. ACTIVITY & PUBLICATION FILTERS
========================================================= */

document.querySelectorAll('.filters').forEach(function (group) {

    const section = group.closest('section');

    if (!section) {
        return;
    }

    const cards = Array.from(
        section.querySelectorAll('[data-category]')
    );

    const buttons = group.querySelectorAll(
        'button[data-filter]'
    );

    const search = section.querySelector('#pub-search');

    const empty = section.querySelector('#no-results');

    let selectedFilter = 'All';


    /* Update Visible Items */

    function updateResults() {

        const query = search
            ? search.value.trim().toLowerCase()
            : '';

        let visibleCount = 0;

        cards.forEach(function (card) {

            const category = card.dataset.category || '';

            const content = card.textContent.toLowerCase();

            const categoryMatch =
                selectedFilter === 'All' ||
                category === selectedFilter;

            const searchMatch =
                content.includes(query);

            const isVisible =
                categoryMatch && searchMatch;

            card.hidden = !isVisible;

            if (isVisible) {

                visibleCount++;

            }

        });


        /* Show Message if No Results Exist */

        if (empty) {

            empty.hidden = visibleCount !== 0;

        }

    }


    /* Category Filter Buttons */

    buttons.forEach(function (button) {

        button.addEventListener('click', function () {

            selectedFilter = button.dataset.filter;

            buttons.forEach(function (item) {

                item.setAttribute(
                    'aria-pressed',
                    String(item === button)
                );

            });

            updateResults();

        });

    });


    /* Live Publication Search */

    if (search) {

        search.addEventListener(
            'input',
            updateResults
        );

    }


    /* Initialize Filters */

    updateResults();

});


/* =========================================================
   04. ACTIVE NAVIGATION LINK
========================================================= */

const sectionLinks = document.querySelectorAll(
    '#navigation a[href^="#"]'
);

const sectionElements = Array.from(sectionLinks)
    .map(function (link) {

        const id = link.getAttribute('href').slice(1);

        return document.getElementById(id);

    })
    .filter(Boolean);


function updateActiveNavigation() {

    const scrollPosition = window.scrollY + 150;

    let currentSection = '';

    sectionElements.forEach(function (section) {

        const sectionTop =
            section.getBoundingClientRect().top +
            window.scrollY;

        if (scrollPosition >= sectionTop) {

            currentSection = section.id;

        }

    });

    sectionLinks.forEach(function (link) {

        const target = link.getAttribute('href');

        if (target === '#' + currentSection) {

            link.setAttribute(
                'aria-current',
                'location'
            );

        } else {

            link.removeAttribute('aria-current');

        }

    });

}

if (sectionElements.length > 0) {

    window.addEventListener(
        'scroll',
        updateActiveNavigation,
        { passive: true }
    );

    window.addEventListener(
        'resize',
        updateActiveNavigation
    );

    updateActiveNavigation();

}


/* =========================================================
   05. CONTACT FORM
========================================================= */

const contactForm = document.querySelector('#contact-form');

if (contactForm) {

    contactForm.addEventListener('submit', function (event) {

        event.preventDefault();


        /* Validate Form */

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }


        /* Retrieve Form Data */

        const formData = new FormData(contactForm);

        const name = String(
            formData.get('name') || ''
        ).trim();

        const email = String(
            formData.get('email') || ''
        ).trim();

        const phone = String(
            formData.get('phone') || ''
        ).trim();

        const message = String(
            formData.get('message') || ''
        ).trim();


        /* Validate Required Information */

        const formNote = document.querySelector('#form-note');

        if (!name || !email || !message) {

            if (formNote) {

                formNote.textContent =
                    'Please complete all required fields.';

            }

            return;

        }


        /* Email Recipient */

        const recipient = 'anupjana777@ieee.org';


        /* Prepare Email Subject */

        const subject =
            'Academic Enquiry from ' + name;


        /* Prepare Email Message */

        const body = [
            'Dear Anup Kumar Jana,',
            '',
            message,
            '',
            'Regards,',
            name,
            '',
            'Contact Information:',
            'Name: ' + name,
            'Email: ' + email,
            'Phone: ' + (phone || 'Not provided')
        ].join('\n');


        /* Generate Email Link */

        const mailtoLink =
            'mailto:' + recipient +
            '?subject=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(body);


        /* Open Default Email Application */

        window.location.href = mailtoLink;


        /* Display Information */

        if (formNote) {

            formNote.textContent =
                'Please complete and send the message ' +
                'from your email application. ' +
                'No email has been sent automatically.';

        }

    });

}


/* =========================================================
   06. BACK TO TOP BUTTON
========================================================= */

const backTop = document.querySelector('.back-top');

function updateBackToTop() {

    if (!backTop) {
        return;
    }

    backTop.hidden = window.scrollY < 350;

}

if (backTop) {

    window.addEventListener(
        'scroll',
        updateBackToTop,
        { passive: true }
    );

    updateBackToTop();

    backTop.addEventListener('click', function (event) {

        event.preventDefault();

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        window.scrollTo({

            top: 0,

            behavior: reducedMotion
                ? 'auto'
                : 'smooth'

        });

    });

}


/* =========================================================
   END OF JAVASCRIPT
========================================================= */
