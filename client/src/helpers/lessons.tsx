import CustomLink from "../components/CustomLink";

export const getSectionHeader = (title: string, page?: string, section?: string) => {
  const pageUrl = (page || title).toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[.!?\\]/g, '');
  const sectionId = (section || title).toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[.!?\\]/g, '');

  let url = `/lessons/${pageUrl}`;
  if (section) {
    url = `${url}#${sectionId}`;
  }

  return (
    <h3 id={sectionId}>
      <CustomLink 
        title={title}
        to={url}
      />
    </h3>
  );
}