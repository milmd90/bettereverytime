import { HashLink } from "react-router-hash-link";

export const getMusicTheoryHeader = (title: string, sectionRaw?: string) => {
  const section = (sectionRaw || title).toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[.!?\\]/g, '');
  return getSectionHeader(title, 'music-theory', section);
}

export const getGuitarLessonHeader = (title: string, pageRaw?: string) => {
  const page = (pageRaw || title).toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[.!?\\]/g, '');
  return getSectionHeader(title, page);
}

const getSectionHeader = (title: string, page: string, section?: string) => {
  return (
    // Use HashLink to allow smooth scrolling to the section
    <h3 id={section}>
      <HashLink to={`/lessons/${page}#${section}`} scroll={customScroll} >
        {title}
      </HashLink>
    </h3>
  );
}

// Scroll to adjust for fixed header
export const customScroll = (el) => {
  const offset = 65; // Adjust this value for desired offset in pixels
  const bodyRect = document.body.getBoundingClientRect().top;
  const elementRect = el.getBoundingClientRect().top;
  const elementPosition = elementRect - bodyRect;
  const offsetPosition = elementPosition - offset;

  setTimeout(() => {
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth" // For smooth scrolling
    });
  }, 50);
  //Delay to allow time for the page to render images before scrolling
};