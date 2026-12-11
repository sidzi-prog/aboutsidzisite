/* Book detail page helpers.
   Theme and language switching remain handled by the shared site scripts. */

(() => {
  "use strict";

  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  document.querySelectorAll(".book-rating[data-rating]").forEach((rating) => {
    const value = Number.parseFloat(rating.dataset.rating);
    const stars = rating.querySelector(".rating-stars");

    if (!stars || !Number.isFinite(value)) return;

    const safeValue = Math.min(5, Math.max(0, value));
    const fullStars = Math.floor(safeValue);
    const hasHalfStar = safeValue - fullStars >= 0.25 && safeValue - fullStars < 0.75;
    const roundedFullStars = safeValue - fullStars >= 0.75 ? fullStars + 1 : fullStars;
    const emptyStars = 5 - roundedFullStars - (hasHalfStar ? 1 : 0);

    stars.textContent =
      "★".repeat(roundedFullStars) +
      (hasHalfStar ? "½" : "") +
      "☆".repeat(Math.max(0, emptyStars));

    stars.setAttribute("aria-label", `Rated ${safeValue} out of 5`);
  });
})();
