const gallery = document.getElementById("gallery");
const pageInfo = document.getElementById("pageInfo");
const prevBtn = document.getElementById("prevBtn");
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

const head = document.getElementById('head');
const menuBtn = document.getElementById('menuBtn');
const lines = menuBtn.querySelectorAll('span');
const mobileMenu = document.getElementById('mobileMenu');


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


let currentPage = 1;
const itemsPerPage = 12;

// Sample images (replace with your own)
const images = [
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/5bfe9507b1c13188d2018a8b5a2132ae.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/20250513_080515.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/20250529_150609 (1).jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/20250603_132104.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/20250613_131208.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/20250726_090100.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/501466997_549734074876811_7055546112453222485_n.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/503078917_549734054876813_4791309713158421417_n.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/524060617_593356233847928_2641603718469749501_n.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/a10b44df71dcce5471281f6cf070bbd2 - Copy.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/a10b44df71dcce5471281f6cf070bbd2.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/aa838b76-0333-4598-9940-505062cf69bb.jpeg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/ad.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/b5dfd2d8-97dd-4a6c-938b-f416c04b5f39.jpeg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/b20c3639-f42a-4d48-9bcc-237215c89112.jpeg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/bbq.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/BELLE TRESSES.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/big sis.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/church flyer.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/dah (1).jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/design 1.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/design 2.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/discount KCT.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/ek.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/ELEGANT TOUCH INTERIORS.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/emminto.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/fr.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/HAIR FICTION.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/HAIR P.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/hcn.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/holiday package flyer.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/kct ad design.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/kct launch flyer.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/KCT signpost 2.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/me-Photoroom-Photoroom (1).jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/MIM.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/NATURE 2.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/nature.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/no_change-Photoroom-Photoroom (1).jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/no_change-Photoroom-Photoroom (3).jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/no_change-Photoroom.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/OLAMI (1).jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/press.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/quintte-Photoroom-Photoroom.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/real estate.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/salon.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/student holiday package flyer.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/the maxi org.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/tonia.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/vero.jpg",
  "../../Assets/images/Advertisement flyer-20260315T131524Z-3-001/Advertisement flyer/yuh.jpg",
];
// OPEN MODAL
function openModal(src) {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  modalImg.src = src;
}

// CLOSE MODAL
function closeModalFunc() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

closeModal.addEventListener("click", closeModalFunc);

// Close when clicking background
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModalFunc();
});
// Render cards
function renderGallery() {
  gallery.innerHTML = "";

  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;

  let pageItems = images.slice(start, end);

  pageItems.forEach(img => {
    const card = document.createElement("div");

    card.className = `
      relative rounded-xl overflow-hidden shadow hover:scale-105 transition ease-in-out duration-300
    `;

    card.innerHTML = `
      <img src="${img}" class="w-full h-50 object-cover">

      <!-- overlay -->
      <div class="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition"></div>
    `;

    card.addEventListener("click", () => openModal(img));
    gallery.appendChild(card);
  });

  updatePageInfo();
}

// Update page text
function updatePageInfo() {
  let totalPages = Math.ceil(images.length / itemsPerPage);
  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

  prevBtn.disabled = currentPage === 1;
}

// Next page
document.querySelector("button:nth-child(2)").addEventListener("click", () => {
  let totalPages = Math.ceil(images.length / itemsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderGallery();
  }
});

// Prev page
prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderGallery();
  }
});

// Initial load
renderGallery();