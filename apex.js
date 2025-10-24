document.addEventListener("DOMContentLoaded", () => {
  console.log("App loaded");

  // Example: Lazy load images
  const images = document.querySelectorAll("img[loading='lazy']");
  images.forEach(img => {
    img.addEventListener("load", () => {
      console.log(`Loaded: ${img.src}`);
    });
  });
});
@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}