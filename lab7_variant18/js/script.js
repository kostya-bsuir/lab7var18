document.addEventListener("DOMContentLoaded", function () {
  var burgerBtn = document.getElementById("burgerBtn");
  var mainNav = document.getElementById("mainNav");

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  var slides = document.querySelectorAll(".slide");
  var dots = document.querySelectorAll(".dot");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var currentIndex = 0;

  function showSlide(index) {
    if (!slides.length) {
      return;
    }
    if (index < 0) {
      currentIndex = slides.length - 1;
    } else if (index >= slides.length) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    slides.forEach(function (slide, i) {
      slide.classList.toggle("is-active", i === currentIndex);
    });

    dots.forEach(function (dot, i) {
      var active = i === currentIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      showSlide(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      showSlide(currentIndex + 1);
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      var idx = parseInt(dot.getAttribute("data-index"), 10);
      if (!isNaN(idx)) {
        showSlide(idx);
      }
    });
  });

  setInterval(function () {
    showSlide(currentIndex + 1);
  }, 6000);
});
