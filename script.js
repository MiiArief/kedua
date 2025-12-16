document.addEventListener("DOMContentLoaded", () => {
  const giftCard = document.querySelector(".gift-card");
  const openBtn = document.getElementById("open-surprise");
  const toggle = document.getElementById("theme-toggle");
  const burst = document.querySelector(".confetti-burst");

  const themes = [
    "pink-mode","lightpink-mode","hotpink-mode",
    "deeppink-mode","palevioletred-mode",
    "fuchsia-mode","magenta-mode"
  ];

  let themeIndex = 0;

  /* FLIP CARD */
  giftCard.addEventListener("click", () => {
    giftCard.classList.toggle("flipped");
    burst.classList.add("active");
    setTimeout(()=>burst.classList.remove("active"),1500);
  });

  openBtn.addEventListener("click", e => {
    e.stopPropagation();
    giftCard.classList.add("flipped");
    burst.classList.add("active");
    setTimeout(()=>burst.classList.remove("active"),1500);
  });

  /* THEME TOGGLE (SAFE) */
  toggle.addEventListener("click", () => {
    themes.forEach(t => document.body.classList.remove(t));
    document.body.classList.add(themes[themeIndex]);
    themeIndex = (themeIndex + 1) % themes.length;
  });
});
