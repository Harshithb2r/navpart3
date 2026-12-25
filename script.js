// Scroll progress indicator
const progressBar = document.getElementById("progressBar");

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${Math.min(progress, 100)}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

// Hide the video placeholder once a real video file can be loaded.
const video = document.getElementById("myVideo");
const placeholder = document.getElementById("videoPlaceholder");

video.addEventListener("loadedmetadata", () => {
  placeholder.classList.add("hidden");
});

video.addEventListener("error", () => {
  // Keep the helpful placeholder visible until you add your video file.
  placeholder.classList.remove("hidden");
});
