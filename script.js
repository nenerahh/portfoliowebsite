// SCROLLING SKILLS

const sklVideo = document.querySelector('.skl_flex');

if (sklVideo && !sklVideo.dataset.cloned) {

    const items = Array.from(sklVideo.children);

    items.forEach(item => {

        const duplicateNode = item.cloneNode(true);

        duplicateNode.setAttribute("aria-hidden", "true");
        duplicateNode.alt = "";

        sklVideo.appendChild(duplicateNode);

    });

    sklVideo.dataset.cloned = "true";
}


// NAVBAR SWITCHING AND ACTIVE SECTION HIGHLIGHTING

const header = document.querySelector('.header');

const navLinks = document.querySelectorAll('.header .navbar a');

const navSections = Array.from(navLinks)
    .map(link => ({
        link: link,
        section: document.getElementById(link.hash.slice(1))
    }))
    .filter(item => item.section);


function updateNavbar() {

    if (!header || !navSections.length) return;

    const trigger = Math.max(
        window.innerHeight * 0.25,
        header.offsetHeight + 15
    );

    let activeItem = navSections[0];


    // Find the section currently being viewed

    navSections.forEach(item => {

        const rect = item.section.getBoundingClientRect();

        if (rect.top <= trigger) {
            activeItem = item;
        }

    });


    // Highlight Contact when reaching the bottom

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        activeItem = navSections[navSections.length - 1];
    }


    // Highlight the correct navbar link

    navLinks.forEach(link => {

        link.classList.remove('active');
        link.removeAttribute('aria-current');

    });

    activeItem.link.classList.add('active');

    activeItem.link.setAttribute('aria-current', 'location');


    // Change the navbar theme

    const currentTheme =
        activeItem.section.dataset.theme || 'default';

    header.dataset.theme = currentTheme;

    header.classList.toggle(
        'project-navbar',
        currentTheme !== 'default'
    );


    // Account for the fixed navbar

    document.documentElement.style.setProperty(
        '--navbar-height',
        `${header.offsetHeight + 10}px`
    );

}

window.addEventListener('scroll', updateNavbar, {
    passive: true
});

window.addEventListener('resize', updateNavbar);
window.addEventListener('load', updateNavbar);

updateNavbar();



// ASENSE SLIDESHOW

const asenseSlider = document.querySelector('.asense-slideshow');

const asensePrev = document.querySelector('#asense-prev');

const asenseNext = document.querySelector('#asense-next');

const asenseCount = document.querySelector('#asense-slide-count');


if (asenseSlider && asensePrev && asenseNext && asenseCount) {

    const totalSlides = asenseSlider.children.length;


    // Automatically display the correct number of slides

    asenseCount.textContent = totalSlides
        ? `1 / ${totalSlides}`
        : '0 / 0';


    // Previous slide

    asensePrev.addEventListener('click', () => {

        asenseSlider.scrollBy({

            left: -asenseSlider.clientWidth,
            behavior: 'smooth'

        });

    });


    // Next slide

    asenseNext.addEventListener('click', () => {

        asenseSlider.scrollBy({

            left: asenseSlider.clientWidth,
            behavior: 'smooth'

        });

    });


    // Update slide counter

    function updateSlideCount() {

        if (!totalSlides || !asenseSlider.clientWidth) return;

        const currentSlide = Math.max(
            1,
            Math.min(
                totalSlides,
                Math.round(
                    asenseSlider.scrollLeft / asenseSlider.clientWidth
                ) + 1
            )
        );

        asenseCount.textContent =
            `${currentSlide} / ${totalSlides}`;

    }

    asenseSlider.addEventListener('scroll', updateSlideCount);

    window.addEventListener('resize', updateSlideCount);

    updateSlideCount();

}



// LUCA POLARE — AUTOMATIC 3D CAROUSEL

(() => {

    const carousel = document.querySelector('.luca-coverflow');

    if (!carousel) return;

    const cards = Array.from(
        carousel.querySelectorAll('.luca-cover-card')
    );

    if (!cards.length) return;

    let current = cards.length > 1 ? 1 : 0;

    let paused = false;


    // Update carousel positions

    function updateCarousel() {

        cards.forEach((card, index) => {

            let position = index - current;

            if (position > 2) {
                position -= cards.length;
            }

            if (position < -2) {
                position += cards.length;
            }

            card.dataset.position = position;

        });

    }


    // Automatic rotation

    setInterval(() => {

        if (
            paused ||

            document.hidden ||

            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches ||

            (
                window.matchMedia('(hover: hover)').matches &&
                carousel.matches(':hover')
            ) ||

            carousel.querySelector(':focus-visible')

        ) return;

        current = (current + 1) % cards.length;

        updateCarousel();

    }, 3000);


    cards.forEach((card, index) => {

        card.addEventListener('click', () => {

            if (current === index) {

                paused = !paused;

            } else {

                current = index;

                updateCarousel();

            }

        });

    });

    updateCarousel();

})();