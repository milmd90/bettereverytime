import { HashLink } from "react-router-hash-link";

export const getSectionHeader = (title: string) => {
  const id = title.toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[.!?\\]/g, '');

  return (
    // Use HashLink to allow smooth scrolling to the section
    <h4 id={id}>
      <HashLink to={`/music-theory#${id}`} scroll={customScroll} >
        {title}
      </HashLink>
    </h4>
  );
}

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