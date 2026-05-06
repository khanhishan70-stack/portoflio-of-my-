// Smooth click effect
document.getElementById("startBtn").addEventListener("click", () => {
  alert("Welcome! Let's start your journey 🚀");
});
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },

    line_linked: {
      enable: true,
      distance: 150,
      color: "#6366f1",
      opacity: 0.4,
      width: 1
    },

    move: {
      enable: true,
      speed: 2
    }
  }
});
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 50) {
    header.style.background = "rgba(0,0,0,0.7)";
  } else {
    header.style.background = "rgba(255,255,255,0.05)";
  }
});