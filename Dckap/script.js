const filterBtn = document.querySelector(".filter-btn");
const rightContainer = document.querySelector(".right-container");
const chevron = document.querySelector(".filter-header .chevron");
const clear = document.querySelector(".filter-header .clear");

filterBtn.addEventListener(
  "click",
  () => (rightContainer.style.display = "flex")
);
chevron.addEventListener(
  "click",
  () => (rightContainer.style.display = "none")
);

clear.addEventListener("click", () => {
  const checkboxes = rightContainer.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach((cb) => (cb.checked = false));
});

const dropdownHeaders = document.querySelectorAll(".dropdown-header");
dropdownHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const content = header.nextElementSibling;
    content.style.display = content.style.display === "flex" ? "none" : "flex";
  });
});
