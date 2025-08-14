// Scroll to adjust for fixed header
export const customScroll = (el) => {
  const offset = 65; // Adjust this value for desired offset in pixels
  const bodyRect = document.body.getBoundingClientRect().top;
  const elementRect = el.getBoundingClientRect().top;
  const elementPosition = elementRect - bodyRect;
  const offsetPosition = elementPosition - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth" // For smooth scrolling
  });
};