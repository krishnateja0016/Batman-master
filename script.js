// Delay in milliseconds (3 seconds)
const REVEAL_DELAY = 3000;

// Final Batman origin content (real text)
const finalTitle = "The Legend of the Dark Knight";

const finalSubtitle =
  "This is the story of a silent figure watching over Gotham, a myth to criminals and a warning written in the dark.";

const finalParagraphs = [
  "As a child, Bruce Wayne watched his parents murdered in a Gotham alley. That single night shattered his sense of safety and left a fear he could never completely outrun.",
  "Instead of letting that fear break him, Bruce forged it into discipline. He trained his body and mind for years, studied criminals, and learned how symbols could turn terror back on those who prey on the weak.",
  "One night, when a bat crashed through his window, he chose it as the emblem of his war on crime. In the shadows of Gotham, Bruce Wayne became Batman — a nightmare to criminals and a quiet promise to anyone who still believes in justice.",
  "This story carries one message: even in the darkest city, one person can choose to be the light."
];

const finalFooter =
  "He is the Dark Knight — always there to remind Gotham it is never truly alone.";

// Main logic: run after the DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const scrambledBlocks = document.querySelectorAll(".scrambled");
  const titleEl = document.getElementById("scrambled-title");
  const subtitleEl = document.querySelector(".subtitle");
  const contentParagraphs = document.querySelectorAll(".content .scrambled");
  const footerEl = document.querySelector(".footer-text");

  // Optional: add a slight "incoming" effect before reveal
  scrambledBlocks.forEach((el) => el.classList.add("reveal-start"));

  setTimeout(() => {
    // Replace heading and subtitle
    if (titleEl) titleEl.textContent = finalTitle;
    if (subtitleEl) subtitleEl.textContent = finalSubtitle;

    // Replace main paragraphs
    contentParagraphs.forEach((p, index) => {
      if (finalParagraphs[index]) {
        p.textContent = finalParagraphs[index];
      }
    });

    // Replace footer
    if (footerEl) footerEl.textContent = finalFooter;

    // Trigger reveal animation
    scrambledBlocks.forEach((el) => {
      // Force reflow to ensure transition runs
      void el.offsetWidth;
      el.classList.remove("reveal-start");
      el.classList.add("revealed");
    });
  }, REVEAL_DELAY);
});