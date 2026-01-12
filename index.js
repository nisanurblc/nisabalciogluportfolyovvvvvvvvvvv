function showImage() {
  document.getElementById("hoverImage").style.display = "block";
}

function hideImage() {
  document.getElementById("hoverImage").style.display = "none";
}

window.addEventListener("scroll", function () {
  const menu = document.querySelector(".menu-container");

  if (window.scrollY > 50) {
    menu.style.backgroundColor = "rgba(0, 0, 0, 0.6)";
  } else {
    menu.style.backgroundColor = "transparent";
  }
});
window.addEventListener("load", function () {
  const intro = document.querySelector(".fade-in");
  intro.style.opacity = "1";
  intro.style.transform = "translateY(0)";
});