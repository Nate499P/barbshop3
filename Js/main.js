




// ----- DOM ELEMENTS -----
const yearEl = document.getElementById("year");

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

const ctaBtn = document.getElementById("ctaBtn");
const callBtn = document.getElementById("callBtn");

const phoneLink = document.getElementById("phoneLink");
const heading = document.getElementById("heroHeading");

// ----- HELPERS / FUNCTIONS -----

// UPDATE FOOTER YEAR AUTOMATICALLY
const setCurrentYear = () => {
    const now = new Date();
    yearEl.textContent = now.getFullYear();
};

// toggle mobile menu open/close
let isMenuOpen = false;

const toggleMobileMenu = () => {
    if (!mobileMenu) return;

    if (isMenuOpen === false) {
        mobileMenu.classList.add("is-open");
        isMenuOpen = true;
    } else {
        mobileMenu.classList.remove("is-open");
        isMenuOpen = false;
    }
};

//  CLOSE MOBILE MENU (used when a link is clicked)
const closeMobileMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    isMenuOpen = false;
};

// RESUABLE FUNCTION WITH PARAMETERS (practice pattern)
const updateHeadingText = (newtext) => {
    if (!heading) return;
    heading.textContent = newtext;
};

// ------- EVENT LISTENERS --------

//  1) set year on page load
setCurrentYear();

// 2) Hamburger menu toggle
if (menuBtn) {
    ctaBtn.addEventListener("click", () => {
        toggleMobileMenu();
    });
}

//  3) close mobile mune when a mobile link is clicked (event delegation)
if (mobileMenu) {
    mobileMenu.addEventListener("click", () => {
        // if they click an <a> inside the menu, close it
        if (event.target.tagName === "A") {
            closeMobileMenu();
        }
    });
}

//  4)  CTA button "book now" (placeholder behavior)
if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
        updateHeadingText("Booking coming next - great choice!");
    });
}

// 5) Call button: try to use the phone number in the footer
if (callBtn) {
    callBtn.addEventListener ("click", () => {
        // if you later set phoneLink href to tel:, this will work perfectly
        // for now, this is a beginner friendly placeholder
        if (phoneLink) {
            updateHeadingText("Call us at " + phoneLink.textContent);
        } else {
            updateHeadingText("Call feature comign next!");
        }
    });
}
