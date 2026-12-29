import { ProjectSection } from "../components/ProjectSection";

export default function Music() {
  return (
    <ProjectSection
      title="Bandcamp Directory"
      summary="A searchable band directory, designed to plot data from Metal Archives on a map and help venues find and book bands."
      tech={["React", "Express", "Firebase", "Scrapy"]}
      repoUrl="https://github.com/miacab89/Bandcamp-Directory"
    />
  );
}
