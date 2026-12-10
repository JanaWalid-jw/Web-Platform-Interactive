const welcomeBtn = document.getElementById("welcomeBtn");
const themeBtn = document.getElementById("themeBtn");
const toggleNoteBtn = document.getElementById("toggleNoteBtn");
const backToTop = document.getElementById("backToTop");

const welcomeModal = document.getElementById("welcomeModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalAction = document.getElementById("modalAction");
const noteBox = document.getElementById("extraNote");

let lastFocusedElement = null;

// Open the welcome modal
function openWelcomeModal() {
    lastFocusedElement = document.activeElement;
    welcomeModal.classList.add("is-open");
    welcomeModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalAction.focus();
}

// Close the welcome modal and restore focus
function closeWelcomeModal() {
    welcomeModal.classList.remove("is-open");
    welcomeModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
}

welcomeBtn.addEventListener("click", openWelcomeModal);
modalClose.addEventListener("click", closeWelcomeModal);
modalAction.addEventListener("click", closeWelcomeModal);
modalBackdrop.addEventListener("click", closeWelcomeModal);

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && welcomeModal.classList.contains("is-open")) {
        closeWelcomeModal();
    }
});

// Toggle between light and dark mode
themeBtn.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-mode");
    themeBtn.setAttribute("aria-pressed", String(isDark));

    const label = themeBtn.querySelector(".btn-text");
    if (label) {
        label.textContent = isDark ? "الوضع الفاتح" : "الوضع الداكن";
    }
});

// Show or hide the note box
toggleNoteBtn.addEventListener("click", function () {
    const isHidden = noteBox.classList.toggle("hidden");
    toggleNoteBtn.setAttribute("aria-expanded", String(!isHidden));

    const label = toggleNoteBtn.querySelector(".btn-text");
    if (label) {
        label.textContent = isHidden ? "إظهار الملاحظة" : "إخفاء الملاحظة";
    }
});

// Scroll smoothly back to the top
backToTop.addEventListener("click", function (event) {
    event.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
