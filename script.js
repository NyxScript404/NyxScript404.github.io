document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".surah-btn");
  const surahs = document.querySelectorAll(".surah");
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(b => b.style.display = "none");
      const targetId = button.getAttribute("data-target");
      const targetDiv = document.getElementById(targetId);
      targetDiv.classList.remove("hidden");
      targetDiv.classList.add("visible");
      targetDiv.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  const backButtons = document.querySelectorAll(".back-btn");
  backButtons.forEach(back => {
    back.addEventListener("click", () => {
      surahs.forEach(s => {
        s.classList.remove("visible");
        s.classList.add("hidden");
      });
      buttons.forEach(b => b.style.display = "inline-block");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
});
