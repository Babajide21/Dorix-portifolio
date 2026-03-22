 const menuBtn = document.getElementById('menuBtn');
 const head = document.getElementById('head');
  const mobileMenu = document.getElementById('mobileMenu');
  const lines = menuBtn.querySelectorAll('span');


  let isOpen = false;
  let lastscroll = window.scrollY

  window.addEventListener("scroll",() => {
    let currentscroll = window.scrollY

    if (currentscroll > 50) {
      head.classList.add("bg-[#ebffff]")
      head.classList.remove("backdrop-blur-md")
    }else{
      head.classList.remove("bg-[#ebffff]")
      head.classList.add("backdrop-blur-md")
    }
  })

  menuBtn.addEventListener('click', () => {
    isOpen = !isOpen;

    if (isOpen) {
      mobileMenu.style.maxHeight = mobileMenu.scrollHeight + "px";

      // Animate hamburger into X
      lines[0].classList.add("rotate-60", "translate-y-2");
      lines[1].classList.add("opacity-0");
      lines[2].classList.add("-rotate-60", "-translate-y-2");

    } else {
      mobileMenu.style.maxHeight = "0px";

      // Reset hamburger
      lines[0].classList.remove("rotate-60", "translate-y-2");
      lines[1].classList.remove("opacity-0");
      lines[2].classList.remove("-rotate-60", "-translate-y-2");
    }
  });

   // Scroll Reveal Animation
  const reveals = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    reveals.forEach(reveal => {
      const boxTop = reveal.getBoundingClientRect().top;

      if (boxTop < triggerBottom) {
        reveal.classList.add('opacity-100', 'translate-y-0');
        reveal.classList.remove('opacity-0', 'translate-y-8');
      }
    });
  }

  reveals.forEach(el => {
    el.classList.add('opacity-0', 'translate-y-8', 'transition', 'duration-700');
  });

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  // Tailwind script already loaded via CDN
        // Optional: make it even more perfect on load
        window.addEventListener('load', () => {
            console.log('%c✅ Dorix landing page built perfectly with Tailwind CSS', 'color:#1e40af; font-size:14px; font-weight:600');
        });




const carousel = document.getElementById("carousel");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");

    const slides = carousel.children;
    const totalSlides = slides.length;

    let currentIndex = 0;

    function updateSlide() {
        carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlide();
    });

    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlide();
    });