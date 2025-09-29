// script.js
document.addEventListener("DOMContentLoaded", () => {
  // get all the clickable objects
  const objects = document.querySelectorAll("img.object");

  objects.forEach(img => {
    img.addEventListener("click", () => {
      const item = img.dataset.item; // get the identifier
      const word = document.querySelector(`.bank p[data-item="${item}"]`);

      // mark as found
      img.classList.add("found");
      if (word) word.classList.add("found");

      // check if all are found
      const all = document.querySelectorAll(".bank p");
      const found = document.querySelectorAll(".bank p.found");

      if (all.length === found.length) {
        document.querySelector("a").style.display = "block";
      }
    });
  });
});
