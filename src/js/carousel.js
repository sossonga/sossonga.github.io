const carousel = document.querySelector("#carousel");

if (carousel) {
  const track = carousel.querySelector(".carousel-track");
  const slides = carousel.querySelectorAll(".carousel-slide");
  const prevButton = carousel.querySelector(".prev");
  const nextButton = carousel.querySelector(".next");
  const pauseButton = carousel.querySelector(".pause");
  const dotsContainer = carousel.querySelector(".carousel-dots");

  let currentSlide = 0;
  let autoplay = null;

  // Pause states
  let userPaused = false;
  let hovered = false;
  let focused = false;

  // Respect reduced motion preferences
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Create navigation dots
  slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.classList.add("carousel-dot");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

    dot.addEventListener("click", () => {
      showSlide(index);
      restartAutoplay();
    });

    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".carousel-dot");

  // Display a slide
  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  // Previous slide
  prevButton.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    restartAutoplay();
  });

  // Next slide
  nextButton.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    restartAutoplay();
  });

  // Update pause button text
  function updatePauseButton() {
    pauseButton.textContent = userPaused ? "Play" : "Pause";

    pauseButton.setAttribute(
      "aria-label",
      userPaused ? "Play slideshow" : "Pause slideshow"
    );
  }

  // Determine whether autoplay should run
  function shouldPlay() {
    return !userPaused && !hovered && !focused && !reducedMotion;
  }

  // Start autoplay
  function startAutoplay() {
    clearInterval(autoplay);
    autoplay = null;

    if (shouldPlay()) {
      autoplay = setInterval(() => {
        showSlide(currentSlide + 1);
      }, 5000);
    }
  }

  // Restart autoplay
  function restartAutoplay() {
    startAutoplay();
  }

  // Pause / play button
  pauseButton.addEventListener("click", () => {
    userPaused = !userPaused;
    updatePauseButton();
    startAutoplay();
  });

  // Pause when hovering
  carousel.addEventListener("mouseenter", () => {
    hovered = true;
    startAutoplay();
  });

  carousel.addEventListener("mouseleave", () => {
    hovered = false;
    startAutoplay();
  });

  // Pause when keyboard focus enters
  carousel.addEventListener("focusin", () => {
    focused = true;
    startAutoplay();
  });

  // Resume when keyboard focus leaves
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) {
      focused = false;
      startAutoplay();
    }
  });

  // Initialize
  showSlide(0);
  updatePauseButton();
  startAutoplay();
}
