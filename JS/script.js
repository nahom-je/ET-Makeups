"use strict";
const header = document.querySelector(".header");
const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnCloseModal = document.querySelector(".btn--close-modal");
const btnsOpenModal = document.querySelectorAll(".btn--full");
const navbar = document.querySelector(".main-nav");

//for Android or Iphone
const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".main-nav-list");
const navLinks = document.querySelectorAll(".main-nav-link");

navToggle.addEventListener("click", function () {
  navList.classList.toggle("nav-open");
  // navToggle.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navList.classList.remove("nav-open");
    // navToggle.classList.remove("active");
  });
});

//modal and overlay
const openModal = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
};

btnsOpenModal.forEach((btn) => btn.addEventListener("click", openModal)); //['1st', '2nd']

// for (let i = 0; i < btnsOpenModal.length; i++)
//   btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

// Scroll Section
// const btnScroll = document.querySelector(".btn--outline");
// const section1 = document.querySelector("#section--how");

// btnScroll.addEventListener("click", function (event) {
//   event.preventDefault;
//   const sectionHowScroll = section1.getBoundingClientRect();

//   const absoluteTop = sectionHowScroll.top + window.pageYOffset;
// //   const absoluteLeft = sectionHowScroll.left + window.pageXOffset;

//   window.scrollTo(absoluteLeft,absoluteTop);
// });

//My Idea
// const inputTexts = document.querySelector(".inputs").value;
// const createAccBtn = document.querySelector(".create--acc");

// createAccBtn.style.opacity = "0.5";

// if (inputTexts === "") {
//   createAccBtn.style.backgroundColor = "red";
// }

const inputs = document.querySelectorAll(".inputs");
const createAccBtn = document.querySelector(".create--acc");

// Function to check if all inputs are empty and update button state
function updateButtonState() {
  let allEmpty = true;
  inputs.forEach(function (input) {
    if (input.value.trim() !== "") {
      allEmpty = false;
    }
  });
  if (allEmpty) {
    createAccBtn.style.backgroundColor = "#d1a3b6";
    createAccBtn.classList.remove("add");
  } else {
    createAccBtn.style.backgroundColor = "#8b004b";
    createAccBtn.classList.add("add");
  }
}

updateButtonState();

// Add event listeners to all inputs
inputs.forEach(function (input) {
  input.addEventListener("input", updateButtonState);
});

///////////////
const btnScroll = document.querySelector(".btn--outline");
const sectionHow = document.querySelector(".section--how");

if (btnScroll && sectionHow) {
  btnScroll.addEventListener("click", function (event) {
    event.preventDefault();
    sectionHow.scrollIntoView({ behavior: "smooth" });
  });
}

document
  .querySelector(".main-nav-list")
  .addEventListener("click", function (event) {
    event.preventDefault();

    if (event.target.classList.contains("main-nav-link")) {
      console.log("link");
      const id = event.target.getAttribute("href");
      console.log(id);
      document.querySelector(id).scrollIntoView({
        behavior: "smooth",
      });
    }
  });

// document
//   .querySelector(".footer__nav")
//   .addEventListener("click", function (event) {
//     if (event.target.classList.contains("footer-nav-link")) {
//       const id = event.target.getAttribute("href");
//       document.querySelector(id).scrollIntoView({
//         behavior: "smooth",
//       });
//     }
//   });

//Event Delegation
const tabsContainer = document.querySelector(".about__tab-container");
const tabsContent = document.querySelectorAll(".about__content");
const tabs = document.querySelectorAll(".about__tab");

tabsContainer.addEventListener("click", function (event) {
  const clicked = event.target.closest(".about__tab");
  if (!clicked) return;

  //remove active classes
  tabs.forEach(function (tab) {
    return tab.classList.remove("about__tab--active");
  });
  tabsContent.forEach(function (tab) {
    return tab.classList.remove("about__content--active");
  });

  //Target click
  clicked.classList.add("about__tab--active");

  //Activate content area
  document
    .querySelector(`.about__content--${clicked.dataset.tab}`)
    .classList.add("about__content--active");
});

//Sticky Effect
const sectionFeatured = document.querySelector(".section-featured");
const startCoord = sectionFeatured.getBoundingClientRect();

window.addEventListener("scroll", function () {
  if (window.scrollY >= startCoord.top) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

// Sticky Effect
// const sectionFeatured = document.querySelector(".section-featured");

// const stickyNav = function (entries) {
//   const [entry] = entries;
//   if (!entry.isIntersecting) {
//     header.classList.add("sticky");
//   } else {
//     header.classList.remove("sticky");
//   }
// };
// const headerObs = new IntersectionObserver(stickyNav, {
//   root: null, // Use viewport as root
//   threshold: .15, // Trigger when header is fully out of viewport
// });

// headerObs.observe(sectionFeatured); // Observe the header element

const allSections = document.querySelectorAll(".section");
const imgSec = document.querySelectorAll(".step-img");

const revealSec = function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove("section--hidden");
  });
};

const sectionObs = new IntersectionObserver(revealSec, {
  root: null,
  threshold: 0.15,
});

allSections.forEach(function (section) {
  sectionObs.observe(section);
  section.classList.add("section--hidden");
});

const revealImg = function (entries) {
  const [entry] = entries;
  console.log(entry);

  if (!entry.isIntersecting) return;
  entry.target.classList.remove("lazy-img");
};

const imgObs = new IntersectionObserver(revealImg, {
  root: null,
  threshold: 0.25,
});

imgSec.forEach(function (img) {
  imgObs.observe(img);
});

//Slider
const slides = document.querySelectorAll(".slide");
const slider = document.querySelector(".slider");
const btnLeft = document.querySelector(".slider__btn--left");
const btnRight = document.querySelector(".slider__btn--right");

// slider.style.transform = "scale(0.4) translateX(-800)";
// slider.style.overflow = "visible";

let currentSlide = 0;
const maxSlide = slides.length;

const gotoSlide = function (slide) {
  slides.forEach(function (s, i) {
    s.style.transform = `translateX(${100 * (i - slide)}%)`;
  });
};

gotoSlide(currentSlide);

const nextSlide = function () {
  if (currentSlide === maxSlide - 1) {
    currentSlide = 0;
  } else {
    currentSlide++;
  }

  gotoSlide(currentSlide);
};

const leftSlide = function () {
  if (currentSlide === 0) {
    currentSlide = maxSlide - 1;
  } else {
    currentSlide--;
  }

  gotoSlide(currentSlide);
};

btnRight.addEventListener("click", nextSlide);
btnLeft.addEventListener("click", leftSlide);

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    nextSlide();
  } else if (event.key === "ArrowLeft") {
    leftSlide();
  }
});

// You noted the first photo starts at 0%, which is correct initially. The -100% appears after the click because the logic moves all slides relative to the new currentSlide value.

//currentSlide : -100%, 0%, 100%, 200% ...
